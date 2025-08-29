import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import careers from '../data/careers.json'

export default function Constellation(){
  const ref = useRef()
  const [selected, setSelected] = useState(null)

  useEffect(()=>{
    const nodes = careers.nodes.map(d=>({...d}))
    const links = careers.links.map(d=>({...d}))
    const width = 900, height = 500
    d3.select(ref.current).selectAll('*').remove()
    const svg = d3.select(ref.current).attr('width',width).attr('height',height)

    const color = d3.scaleOrdinal().range(['#7c3aed','#06b6d4','#f97316','#10b981','#ef4444'])
    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id(d=>d.id).distance(d=> 80 + (3 - (d.importance||1))*30 ))
      .force('charge', d3.forceManyBody().strength(-220))
      .force('center', d3.forceCenter(width/2, height/2))

    const link = svg.append('g').selectAll('line').data(links).enter().append('line').attr('stroke','#1f2937').attr('stroke-width',1.2)

    const node = svg.append('g').selectAll('g').data(nodes).enter().append('g').call(d3.drag()
      .on('start',(event,d)=>{ if(!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y })
      .on('drag',(event,d)=>{ d.fx = event.x; d.fy = event.y })
      .on('end',(event,d)=>{ if(!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null }))

    node.append('circle')
      .attr('r', d=> 18 + (d.importance||1)*6)
      .attr('fill', d=> color(d.cluster))
      .attr('stroke','#0f172a').attr('stroke-width',2)
      .on('click', (e,d)=> setSelected(d))

    node.append('text').text(d=>d.id).attr('fill','#fff').attr('font-size',12).attr('dy',4).attr('text-anchor','middle')

    simulation.on('tick', ()=>{
      link.attr('x1',d=>d.source.x).attr('y1',d=>d.source.y).attr('x2',d=>d.target.x).attr('y2',d=>d.target.y)
      node.attr('transform', d=>`translate(${d.x},${d.y})`)
    })

    // zoom
    svg.call(d3.zoom().on('zoom', ({transform})=> svg.selectAll('g').attr('transform', transform)))
    return ()=> simulation.stop()
  }, [])

  return (
    <div className="relative">
      <svg ref={ref} className="w-full"></svg>
      {selected && (
        <div className="absolute right-6 top-6 w-80 card">
          <h3 className="text-lg font-bold mb-1">{selected.id}</h3>
          <p className="text-slate-300 mb-2">{selected.description}</p>
          <div className="text-sm">
            <strong>Key skills:</strong>
            <ul className="list-disc ml-5 mt-1">
              {selected.skills.map(s=> <li key={s}>{s}</li>)}
            </ul>
          </div>
          <button onClick={()=>setSelected(null)} className="mt-3 btn bg-gray-500">Close</button>
        </div>
      )}
    </div>
  )
}
