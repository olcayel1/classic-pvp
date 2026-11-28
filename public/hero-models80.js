// Original procedural humanoid meshes; existing animated rig remains the skeleton.
export function refineHero(T,rig,cls,race){
 const skin=race==='Orc'?0x788454:0xc49a79;
 const palette={Warrior:[0x65717d,0xc6a56a],Archer:[0x59452e,0x9b8054],Assassin:[0x292b32,0x74677b],Mage:[0x59364e,0xc9a36a],Priest:[0xd4cdb8,0xb18b45]};
 const [base,trim]=palette[cls]||palette.Warrior;
 const heavy=cls==='Warrior'||cls==='Priest';
 const mat=(color,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:metalness?.42:.82});
 const bodyMat=mat(base,heavy?.55:0),edgeMat=mat(trim,.45),skinMat=mat(skin),dark=mat(0x30251e);
 function part(parent,geo,m,x,y,z,sx=1,sy=1,sz=1){if(!parent)return;const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o;}
 const head=rig.getObjectByName('Head'),spine=rig.getObjectByName('Spine');
 if(cls==='Warrior'){
 const steel=mat(0x85929e,.72), gold=mat(0xb69b60,.65);
 const helmet=part(head,new T.SphereGeometry(.18,16,12,0,Math.PI*2,0,Math.PI*.65),steel,0,.10,0,1,1.08,.94);
 part(head,new T.BoxGeometry(.035,.13,.045),gold,0,.045,.165);
 for(const side of [-1,1]){
 const cheek=part(head,new T.BoxGeometry(.055,.13,.08),steel,side*.135,.025,.075);if(cheek)cheek.rotation.z=side*.18;
 const arm=rig.getObjectByName(side<0?'LeftArm':'RightArm');
 const shoulder=part(arm,new T.SphereGeometry(.16,12,8),steel,0,.015,0,1.1,.65,1);
 part(arm,new T.BoxGeometry(.19,.035,.19),gold,0,-.075,0);
 }
 part(spine,new T.SphereGeometry(.24,16,10),steel,0,.08,.065,1,.95,.48);
 for(let i=0;i<3;i++)part(spine,new T.BoxGeometry(.32-i*.025,.045,.065),steel,0,-.10-i*.045,.15);
 part(spine,new T.BoxGeometry(.12,.055,.045),gold,0,-.23,.16);
 }
 // Sculpted ears and facial profile, attached to the animated head.
 for(const side of [-1,1])part(head,new T.SphereGeometry(.04,10,8),skinMat,side*.16,.08,0,.65,1.35,.85);
 if(cls==='Archer'){
 const leather=mat(0x59452e),green=mat(0x344b32),bronze=mat(0x9b8054,.4);
 part(head,new T.SphereGeometry(.185,16,10,0,Math.PI*2,0,Math.PI*.64),green,0,.105,-.025,1,1.12,1.05);
 part(spine,new T.SphereGeometry(.23,12,10),leather,0,.04,.07,.94,1.05,.46);
 const strap=part(spine,new T.BoxGeometry(.055,.46,.035),dark,0,.015,.18);if(strap)strap.rotation.z=.55;
 part(spine,new T.BoxGeometry(.31,.055,.08),leather,0,-.23,.12);
 part(spine,new T.BoxGeometry(.075,.065,.04),bronze,0,-.23,.18);
 for(const side of [-1,1]){const arm=rig.getObjectByName(side<0?'LeftArm':'RightArm');part(arm,new T.CylinderGeometry(.09,.075,.19,10),leather,0,-.31,0);part(arm,new T.CylinderGeometry(.094,.094,.025,10),bronze,0,-.38,0);}
 }
 if(cls==='Archer'){const q=part(spine,new T.CylinderGeometry(.085,.065,.55,10),dark,.23,-.06,-.22);if(q)q.rotation.z=-.35;for(let k=0;k<4;k++)part(spine,new T.CylinderGeometry(.009,.009,.35,6),edgeMat,.29+k*.035,.28,-.22);}
 if(cls==='Mage'){
 const cloth=mat(0x49283f),gold=mat(0xc9a36a,.45);
 part(head,new T.SphereGeometry(.19,16,10,0,Math.PI*2,0,Math.PI*.65),cloth,0,.11,-.035,1,1.18,1.08);
 part(spine,new T.CylinderGeometry(.15,.26,.48,12),cloth,0,-.24,0);
 for(const side of [-1,1]){const lapel=part(spine,new T.BoxGeometry(.045,.35,.025),gold,side*.09,.02,.18);if(lapel)lapel.rotation.z=side*.24;const arm=rig.getObjectByName(side<0?'LeftArm':'RightArm');part(arm,new T.CylinderGeometry(.085,.13,.23,12),cloth,0,-.26,0);part(arm,new T.CylinderGeometry(.13,.13,.025,12),gold,0,-.38,0);}
 part(spine,new T.BoxGeometry(.32,.045,.10),gold,0,-.19,.09);
 part(spine,new T.OctahedronGeometry(.055),new T.MeshStandardMaterial({color:0x9c72ff,emissive:0x5633aa,emissiveIntensity:.6}),0,.13,.20);
 }
 if(cls==='Priest'){
 const ivory=mat(0xe1dac4,.28),gold=mat(0xb18b45,.65);
 part(head,new T.SphereGeometry(.18,16,10,0,Math.PI*2,0,Math.PI*.58),ivory,0,.11,-.02,1,1.12,1);
 part(spine,new T.SphereGeometry(.235,16,10),ivory,0,.05,.065,1,1,.48);
 part(spine,new T.BoxGeometry(.045,.34,.025),gold,0,.025,.19);
 part(spine,new T.BoxGeometry(.19,.045,.025),gold,0,.09,.19);
 for(const side of [-1,1]){const arm=rig.getObjectByName(side<0?'LeftArm':'RightArm');part(arm,new T.SphereGeometry(.135,12,8),ivory,0,.015,0,1,.65,1);part(arm,new T.CylinderGeometry(.105,.095,.045,12),gold,0,-.32,0);}
 part(spine,new T.CylinderGeometry(.16,.23,.38,12),ivory,0,-.28,0);
 }
 if(cls==='Mage'||cls==='Priest'){for(const side of [-1,1]){const cloth=part(spine,new T.BoxGeometry(.16,.48,.035),bodyMat,side*.14,-.32,-.16);if(cloth)cloth.rotation.z=side*.12;}}
 for(const side of [-1,1]){const arm=rig.getObjectByName(side<0?'LeftArm':'RightArm');part(arm,new T.CylinderGeometry(.10,.085,.16,12),bodyMat,0,-.24,0);part(arm,new T.CylinderGeometry(.102,.102,.024,12),edgeMat,0,-.18,0);}
}
