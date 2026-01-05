import zipfile
import xml.etree.ElementTree as ET
import re
import os

pptx_file = "Portafolio de servicios de 2025 - Xperiencial.pptx"
output_file = "extracted_data.txt"

def extract_text_from_xml(xml_content):
    # Simple regex to strip tags, though XML parsing is safer for structure
    # But for slides, namespaces make ElementTree annoying. 
    # Let's try to just find all <a:t> text </a:t>
    
    # Namespaces usually:
    # xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
    
    # Regex to find text inside <a:t>...</a:t>
    texts = re.findall(r'<a:t>(.*?)</a:t>', xml_content)
    return "\n".join(texts)

def extract_colors_from_xml(xml_content):
    # Find hex codes in srgbClr
    # <a:srgbClr val="FF0000"/>
    colors = re.findall(r'<a:srgbClr val="([0-9a-fA-F]{6})"', xml_content)
    return list(set(colors))

data = []

if not os.path.exists(pptx_file):
    print(f"File not found: {pptx_file}")
    exit(1)

try:
    with zipfile.ZipFile(pptx_file, 'r') as z:
        # 1. Colors from theme
        try:
            theme_xml = z.read('ppt/theme/theme1.xml').decode('utf-8')
            colors = extract_colors_from_xml(theme_xml)
            data.append(f"--- COLORS ---\n{', '.join(colors)}\n")
        except KeyError:
            data.append("--- COLORS ---\n(Theme file not found)\n")

        # 2. Text from slides
        # Get list of slide files, sort them
        slides = [f for f in z.namelist() if f.startswith('ppt/slides/slide') and f.endswith('.xml')]
        # Sort by number: slide1.xml, slide2.xml...
        slides.sort(key=lambda x: int(re.search(r'slide(\d+)', x).group(1)))

        data.append("--- SLIDES ---\n")
        
        for i, slide_path in enumerate(slides):
            slide_xml = z.read(slide_path).decode('utf-8')
            text = extract_text_from_xml(slide_xml)
            data.append(f"Slide {i+1}:\n{text}\n")

    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("\n".join(data))
    
    print(f"Extraction complete. Data saved to {output_file}")

except Exception as e:
    print(f"Error: {e}")
