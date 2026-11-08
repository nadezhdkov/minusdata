# Rewrites the packet id tables of pc/26.3/protocol.json from Mojang's packets.json report, keeping minecraft-data's names
# (aligned through the 26.1 report) and adding the packets 26.3 introduced.
import json, sys
import os
S=os.environ['WORK']  # directory with gen261/, gen263/ (Mojang --reports output) and name-map.json
P='minecraft-data/data/pc/26.3/protocol.json'
rep=json.load(open(S+'/gen263/generated/reports/packets.json'))
names=json.load(open(S+'/name-map.json'))
d=json.load(open(P))
smap={'handshake':'handshaking','status':'status','login':'login','configuration':'configuration','play':'play'}
dmap={'clientbound':'toClient','serverbound':'toServer'}
NEW={'minecraft:post_effects':'post_effects','minecraft:add_transient_block':'add_transient_block',
     'minecraft:swing_animation':'swing_animation','minecraft:punch':'punch','minecraft:spectator_action':'spectator_action'}
STR_LIST=['container',[{'name':'postEffects','type':['array',{'countType':'varint','type':'string'}]}]]
NEWTYPES={
 ('configuration','toClient','post_effects'):STR_LIST,
 ('play','toClient','post_effects'):STR_LIST,
 ('play','toClient','add_transient_block'):['container',[{'name':'location','type':'position'},{'name':'blockState','type':'varint'}]],
 ('play','toClient','swing_animation'):['container',[{'name':'entityId','type':'varint'},{'name':'hand','type':'varint'},
     {'name':'animation','type':['container',[{'name':'type','type':'varint'},{'name':'duration','type':'varint'}]]}]],
 ('play','toServer','punch'):'void',
 ('play','toServer','spectator_action'):['container',[{'name':'spectateEntityId','type':'optvarint'}]],
}
report=[]
for st,dirs in rep.items():
    if st=='handshake': continue
    for dr,pk in dirs.items():
        s,t=smap[st],dmap[dr]
        order=[k for k,_ in sorted(pk.items(), key=lambda kv: kv[1]['protocol_id'])]
        old=names[s+'/'+t]
        mapping={}
        for i,n in enumerate(order):
            mapping['0x%02x'%i]=old.get(n) or NEW[n]
        node=d[s][t]['types']
        pkt=node['packet'][1]
        mapper=pkt[0]['type'][1]
        before=mapper['mappings']
        mapper['mappings']=mapping
        sw=pkt[1]['type'][1]['fields']
        gone=[v for v in before.values() if v not in mapping.values()]
        for g in gone:
            sw.pop(g,None); node.pop('packet_'+g,None)
        newf={}
        for n in order:
            mc=old.get(n) or NEW[n]
            if mc in sw: newf[mc]=sw[mc]
            else:
                kind=NEWTYPES[(s,t,mc)]
                newf[mc]='void' if kind=='void' else 'packet_'+mc
                if kind!='void': node['packet_'+mc]=kind
        # keep the switch in id order like upstream files
        pkt[1]['type'][1]['fields']=newf
        report.append((s+'/'+t,len(before),len(mapping),gone,[m for m in mapping.values() if m not in before.values()]))
json.dump(d,open(P,'w'),indent=2,ensure_ascii=False)
for r in report: print(r)
