import bpy,json,math,sys,os
from mathutils import Vector,Euler
import importlib,addon_utils
bpy.ops.wm.read_factory_settings(use_empty=True)
addon_utils.enable('bl_ext.user_default.mpfb',default_set=True)
hs=importlib.import_module('bl_ext.user_default.mpfb.services.humanservice').HumanService
T=json.load(open('/home/user/nycschool.github.io/tools/characters/makehuman/theo/theo.json'))['targets']
targets=[{"target":k.split("/")[-1],"value":v} for k,v in T.items() if not k.startswith("macrodetails")]
# 같은 체형을 MPFB 겉모양 값으로: 남자, 25세(young), 마른 쪽, 키 조금 크게, 백인
hi=hs._create_default_human_info_dict()
hi['phenotype'].update(gender=1.0,age=0.5,muscle=0.5,weight=0.35,height=0.6,proportions=1.0,race={'asian':0.0,'caucasian':1.0,'african':0.0})
hi.update(targets=targets,eyes='high-poly.mhclo',eyebrows='eyebrow001.mhclo',eyelashes='eyelashes01.mhclo',hair='short_messy.mhclo',
  clothes=['male_elegantsuit01.mhclo','shoes04.mhclo'],skin_mhmat='young_caucasian_male.mhmat',skin_material_type='ENHANCED_SSS',eyes_material_type='PROCEDURAL_EYES',rig='game_engine')
hi['alternative_materials']={}
st=hs.get_default_deserialization_settings(); st['subdiv_levels']=1
b=hs.deserialize_from_dict(hi,st)
rig=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
for n,s in (('upperarm_l',1),('upperarm_r',-1)):
  pb=rig.pose.bones.get(n)
  if pb: pb.rotation_mode='XYZ'; pb.rotation_euler=Euler((0,0,0)); pb.rotation_euler.rotate_axis('Z',math.radians(-s*0)); 
print('bones',[b.name for b in rig.pose.bones][:12])
bpy.context.view_layer.update()

# 게임 엔진 형식(json)으로 내보내기: 쉰 자세(팔 내리기 없음), 아마추어 변형만 끄고 나머지 수정자(가림·세분화)는 적용
zs=[(b.matrix_world@v.co).z for v in b.data.vertices]; H=max(zs)-min(zs); k=1.78/H; rig.scale=(k,k,k); bpy.context.view_layer.update()
def cv(p): return [p.x*10,p.z*10,-p.y*10]
bones=[]; names=[bb.name for bb in rig.data.bones]
for bb in rig.data.bones:
  bones.append({'name':bb.name,'parent':bb.parent.name if bb.parent else '','head':cv(rig.matrix_world@bb.head_local),'tail':cv(rig.matrix_world@bb.tail_local)})
MAP=[('messy','hair','hair_h2809.png',True,3),('elegantsuit','suit','suit.jpg',False,0),('shoes','shoes','shoes.jpg',False,0),('eyebrow','brows','brow.png',True,2),('eyelash','lashes','lash.png',True,2),('high-poly','eyes','eye.png',True,1),('eyes','eyes','eye.png',True,1)]
meshes=[]
dg=bpy.context.evaluated_depsgraph_get()
for o in [x for x in bpy.data.objects if x.type=='MESH' and x.parent==rig or x==b]:
  if o.type!='MESH' or o.name=='Plane': continue
  nm=o.name.lower(); info=('body','skin.jpg',False,0) if o==b else None
  for key,n,t,a,od in MAP:
    if info is None and key in nm: info=(n,t,a,od)
  if info is None: print('skip',o.name); continue
  for m in o.modifiers:
    if m.type=='ARMATURE': m.show_viewport=False
  bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
  oe=o.evaluated_get(dg); me=oe.to_mesh(); me.calc_loop_triangles()
  uvl=me.uv_layers.active.data; W=o.matrix_world
  gi={g.index:g.name for g in o.vertex_groups}
  key2i={}; pos=[];uv=[];si=[];sw=[];idx=[]
  for tri in me.loop_triangles:
    for li in tri.loops:
      vi=me.loops[li].vertex_index; u=tuple(round(c,6) for c in uvl[li].uv)
      kk=(vi,u)
      if kk not in key2i:
        key2i[kk]=len(pos); v=me.vertices[vi]; pos.append(cv(W@v.co)); uv.append(list(u))
        ws=sorted([(g.weight,names.index(gi[g.group])) for g in v.groups if g.group in gi and gi[g.group] in names],reverse=True)[:4]
        tot=sum(w for w,_ in ws) or 1; ws=ws+[(0,0)]*(4-len(ws))
        si+= [j for _,j in ws]; sw+=[w/tot for w,_ in ws]
      idx.append(key2i[kk])
  meshes.append({'name':info[0],'pos':pos,'uv':uv,'idx':idx,'tex':info[1],'alpha':info[2],'order':info[3],'skinIndex':si,'skinWeight':sw})
  print('mesh',info[0],len(pos),len(idx)//3)
  oe.to_mesh_clear()
json.dump({'bones':bones,'meshes':meshes},open(os.environ['OUT']+'/theo_mpfb.json','w'))
