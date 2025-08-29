import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

export default function Radar({ skills }){
  const ref = useRef()
  useEffect(()=>{
    const data = Object.entries(skills).map(([k,v])=>({ axis:k, value:v }))
    const width = 360, height = 360, levels = 5
    d3.select(ref.current).selectAll('*').remove()
    const svg = d3.select(ref.current)
      .attr('width', width).attr('height', height)
      .style('background','transparent')

    const radius = Math.min(width, height)/2 - 40
    const g = svg.append('g').attr('transform', `translate(${width/2},${height/2})`)
    const angleSlice = (Math.PI * 2) / data.length

    // grid
    for(let level=levels; level>0; level--){
      const r = radius * (level/levels)
      g.append('circle').attr('r', r).attr('fill','none').attr('stroke','#1f2937').attr('stroke-width',0.8)
    }

    // axes
    const axisGrid = g.append('g')
    data.forEach((d,i)=>{
      const angle = i * angleSlice - Math.PI/2
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      axisGrid.append('line').attr('x1',0).attr('y1',0).attr('x2',x).attr('y2',y).attr('stroke','#374151').attr('stroke-width',0.8)
      axisGrid.append('text').attr('x', x*1.12).attr('y', y*1.12).text(d.axis).attr('fill','#e6edf3').attr('font-size',11).attr('text-anchor', Math.cos(angle)>0.1 ? 'start' : Math.cos(angle)<-0.1 ? 'end' : 'middle')
    })

    // radar area
    const radarLine = d3.lineRadial()
      .radius(d=> (d.value/5) * radius )
      .angle((d,i)=> i*angleSlice)
      .curve(d3.curveCardinalClosed)

    // gradient
    const defs = svg.append('defs')
    const gradId = 'radarGrad'
    const grad = defs.append('radialGradient').attr('id',gradId)
    grad.append('stop').attr('offset','0%').attr('stop-color','#8b5cf6').attr('stop-opacity',0.9)
    grad.append('stop').attr('offset','100%').attr('stop-color','#06b6d4').attr('stop-opacity',0.6)

    g.append('path')
      .datum(data)
      .attr('d', radarLine)
      .attr('fill', `url(#${gradId})`)
      .attr('stroke','#a78bfa')
      .attr('stroke-width',2)
      .attr('opacity',0.9)
      .on('mouseover', function(){ d3.select(this).transition().attr('opacity',1).attr('stroke-width',3) })
      .on('mouseout', function(){ d3.select(this).transition().attr('opacity',0.9).attr('stroke-width',2) })

    // points
    g.selectAll('.radar-point')
      .data(data).enter()
      .append('circle')
      .attr('class','radar-point')
      .attr('r',4)
      .attr('cx',(d,i)=> Math.cos(i*angleSlice - Math.PI/2) * (d.value/5)*radius)
      .attr('cy',(d,i)=> Math.sin(i*angleSlice - Math.PI/2) * (d.value/5)*radius)
      .attr('fill','#fff')
      .attr('stroke','#06b6d4')
  }, [skills])

  return <svg ref={ref} />
}
