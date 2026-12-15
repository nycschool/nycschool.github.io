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
# 팔 내리기: 아마추어 공간의 앞뒤 축(Y)으로 위팔을 돌려 몸 옆으로(A자 → 차렷에 가깝게)
from mathutils import Matrix
ang=float(os.environ.get('ARM','40'))
for n,sg in (('upperarm_l',1),('upperarm_r',-1)):
  pb=rig.pose.bones[n]; bpy.context.view_layer.update(); M=pb.matrix.copy(); h=M.translation.copy()
  pb.matrix=Matrix.Translation(h)@Matrix.Rotation(math.radians(sg*ang),4,'Y')@Matrix.Translation(-h)@M
bpy.context.view_layer.update()
for o in bpy.data.objects:
  if o.type=='MESH' and 'messy' in o.name.lower():
    for ms in o.material_slots:
      nm=ms.material.node_tree.nodes.get('normalmap')
      if nm: nm.inputs['Strength'].default_value=0   # 물체 기준 노멀맵이라 끔
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=int(os.environ.get('SAMP','48')); sc.cycles.use_denoising=True
sc.render.resolution_x=720; sc.render.resolution_y=1080; sc.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(0.72,0.8,0.9,1); bg.inputs[1].default_value=0.7
bpy.ops.mesh.primitive_plane_add(size=40); fl=bpy.context.object; m=bpy.data.materials.new('fl'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(0.85,0.86,0.88,1); fl.data.materials.append(m)
bpy.ops.object.light_add(type='SUN',rotation=(math.radians(50),0,math.radians(-30))); bpy.context.object.data.energy=3.2; bpy.context.object.data.angle=math.radians(8)
bpy.ops.object.light_add(type='AREA',location=(2,-3,2.2)); L=bpy.context.object; L.data.energy=250; L.data.size=3
L.rotation_euler=(Vector((0,0,1.2))-L.location).to_track_quat('-Z','Y').to_euler()
# 키
zs=[ (b.matrix_world@v.co).z for v in b.data.vertices]; H=max(zs)-min(zs); print('height',H); k=1.78/H; rig.scale=(k,k,k); bpy.context.view_layer.update()   # 키 178cm로 맞춤(지금 방식과 같게)
bpy.ops.object.camera_add(); cam=bpy.context.object; sc.camera=cam; cam.data.lens=float(os.environ.get('LENS','50'))
shots=[(0,5.6,0.95,1.0),(30,5.6,0.95,1.0),(90,5.6,0.95,1.0),(0,1.1,1.66,1.66)]
for i,(yaw,d,ty,cz) in enumerate(shots):
  a=math.radians(yaw); cam.location=(math.sin(a)*d,-math.cos(a)*d,cz); t=Vector((0,0,ty))
  cam.rotation_euler=(t-cam.location).to_track_quat('-Z','Y').to_euler()
  sc.render.filepath=os.environ.get('OUT','/tmp/claude-0/s/595900030233/scratchpad/theoB')+f'/b_{i+1}.png'
  if i in [int(x) for x in os.environ.get('ONLY','0,1,2,3').split(',')]: bpy.ops.render.render(write_still=True)
