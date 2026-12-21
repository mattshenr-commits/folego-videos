import sys, certifi, asyncio, json
certifi.where=lambda: '/root/.ccr/ca-bundle.crt'
import edge_tts
async def main(v,t,out,rate,wj):
    c=edge_tts.Communicate(t,v,rate=rate,boundary="WordBoundary")
    words=[]
    with open(out,'wb') as f:
        async for ch in c.stream():
            if ch["type"]=="audio": f.write(ch["data"])
            elif ch["type"]=="WordBoundary":
                words.append({"w":ch["text"],"s":ch["offset"]/1e7,"e":(ch["offset"]+ch["duration"])/1e7})
    json.dump(words,open(wj,'w'),ensure_ascii=False)
asyncio.run(main(*sys.argv[1:6]))
