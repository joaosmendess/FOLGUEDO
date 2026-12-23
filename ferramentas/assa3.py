# Gera src/20_movimentos.js com os três pacotes (todos CC0)
exec(open('/home/claude/praca/assa2.py').read().split("if __name__=='__main__':")[0])
RAP={'rola','golpeG','leva','levaC','gA','gAr','gB','gBr','gC','pesado','corta','bloq','empurra','voa','quebra','arranha','lanca','magia','levanta','corre','dispara'}
M={}
for k,(f,n,lp) in C.items(): M[k]=assa(f,n,lp,30 if k in RAP else 20)
P=lambda a:Ks[a]
N={'re':('MovementAdvanced','Walking_Backwards',1,24),'ladoE':('MovementAdvanced','Running_Strafe_Left',1,30),'ladoD':('MovementAdvanced','Running_Strafe_Right',1,30),
'desviaT':('MovementAdvanced','Dodge_Backward',0,30),'desviaF':('MovementAdvanced','Dodge_Forward',0,30),'desviaE':('MovementAdvanced','Dodge_Left',0,30),'desviaD':('MovementAdvanced','Dodge_Right',0,30),
'salto':('CombatMelee','Melee_1H_Attack_Jump_Chop',0,30),'blocH':('CombatMelee','Melee_Block_Hit',0,30),
'duasC':('CombatMelee','Melee_Dualwield_Attack_Chop',0,30),'duasR':('CombatMelee','Melee_Dualwield_Attack_Slice',0,30),'duasE':('CombatMelee','Melee_Dualwield_Attack_Stab',0,30),'maL':('CombatMelee','Melee_2H_Attack_Slice',0,30),'maG':('CombatMelee','Melee_2H_Attack_Chop',0,30),'maS':('CombatMelee','Melee_2H_Attack_Spin',0,30),'maR':('CombatMelee','Melee_2H_Attack_Spinning',0,30),'maE':('CombatMelee','Melee_2H_Attack_Stab',0,30),'maP':('CombatMelee','Melee_2H_Idle',1,15),'atira':('General','Throw',0,30),'chute':('CombatMelee','Melee_Unarmed_Attack_Kick',0,30),'tapa':('CombatMelee','Melee_1H_Attack_Slice_Horizontal',0,30),'conjura':('CombatRanged','Ranged_Magic_Summon',0,24),
'levaB':('General','Hit_B',0,30),'pega':('General','PickUp',0,24),'acorda':('Special','Skeletons_Awaken_Floor',0,24),'acordaP':('Special','Skeletons_Awaken_Standing',0,24),'provoca':('Special','Skeletons_Taunt',0,24),
'festa':('Simulation','Cheering',1,20),'acena':('Simulation','Waving',1,20),'chaoD':('Simulation','Sit_Floor_Down',0,20),'chao':('Simulation','Sit_Floor_Idle',1,10),'deita':('Simulation','Lie_Down',0,24),'deitado':('Simulation','Lie_Idle',1,12),'chaoS':('Simulation','Sit_Floor_StandUp',0,20)}
for k,(a,n,lp,fp) in N.items():
    m=assa(P(a),n,lp,fp,*((2.85,4.05) if k=='conjura' else ()))
    if k[:6]=='desvia' or k=='salto': u=np.linspace(0,1,m['n'])[:,None]; m['p'][:,[0,2]]=0
    if k=='salto': m['p'][:,1]=np.where(m['p'][:,1]>0,m['p'][:,1]*1.15,m['p'][:,1]*.7)
    M[k]=m
OS_=[o.replace('_01','') for o in OSU]
grava(M,'/home/claude/praca/src/20_movimentos.js','MOV',"/* Movimentos: Universal Animation Library 1 e 2, de Quaternius (quaternius.com), e KayKit Character Animations, de Kay Lousberg (kaylousberg.com). Todos CC0 1.0 */\nconst OSSOS = "+json.dumps(OS_)+";\nconst POSE_T = "+json.dumps(np.round(BP,4).tolist())+";\n")
