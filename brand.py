"""Responsive website interpretation of the supplied low-resolution symbol."""
import math

def outline():
    def pt(angle,r):
        a=math.radians(angle)
        return f'{50+r*math.cos(a):.2f} {50+r*math.sin(a):.2f}'
    path='M'+pt(-97,47)
    for i in range(12):
        a=-90+30*i
        path+=f' L{pt(a+7,47)} L{pt(a+8,43)} A43 43 0 0 1 {pt(a+22,43)} L{pt(a+23,47)}'
    return path+' Z'

def mark(color='currentColor'):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" class="bm-emblem" aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="{color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
<path d="{outline()}"/>
<path d="M15 61V50a35 35 0 0 1 70 0v10Q73 56 58 57M15 55l13-7 11 2M62 48h11v9"/>
<path fill="{color}" stroke="none" fill-rule="evenodd" d="M47 36h6l.6 4 3.2 1.4 3.3-2.2 4 4-2.1 3.4 1.1 3 3.6.7v5l-3.8.8-3.1 5.6-4-1.6A9.1 9.1 0 1 0 42 57.5l-4.1.1-1.1-3.5-3.5-.6v-5l4.3-.5 1.2-2.5-1.7-3 4-3.5 3.1 2.2 2.5-1.1Z"/>
<path fill="{color}" stroke="none" d="M8 66Q43 46 79 73Q44 54 9 69ZM37 63Q52 64 64 75L63 78Q51 68 37 63Z"/>
</svg>"""
