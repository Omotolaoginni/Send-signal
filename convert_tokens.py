 mresimport json
import re

def to_kebab_case(s):
    # Convert spaces and underscores to hyphens
    s = s.replace(' ', '-').replace('_', '-')
    # Convert camelCase to kebab-case
    s = re.sub(r'(?<!^)(?=[A-Z])', '-', s)
    # Remove multiple hyphens
    s = re.sub(r'-+', '-', s)
    return s.lower()

def is_token(node):
    return isinstance(node, dict) and "value" in node

def extract_tokens(node, path):
    tokens = []
    if isinstance(node, dict):
        if is_token(node):
            val = node["value"]
            if isinstance(val, dict):
                # For typography or complex tokens
                for k, v in val.items():
                    tokens.extend(extract_tokens(v, path + [k]))
            else:
                tokens.append((path, val))
        else:
            for key, value in node.items():
                if key not in ["type", "description", "extensions", "$type", "$description", "$extensions", "blendMode"]:
                    tokens.extend(extract_tokens(value, path + [key]))
    else:
        tokens.append((path, node))
    return tokens

def main():
    json_path = "design-tokens.tokens.json"
    css_path = "design-tokens.css"
    
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    tokens = extract_tokens(data, [])
    
    css_lines = [":root {"]
    
    for path, value in tokens:
        clean_path = [to_kebab_case(str(p)) for p in path]
        var_name = "--sys-" + "-".join(clean_path)
        
        # Format value
        formatted_value = str(value)
        if isinstance(value, (int, float)):
            # Add px to common dimensions if they are numbers
            last_part = clean_path[-1]
            if last_part in ['font-size', 'line-height', 'letter-spacing', 'paragraph-indent', 'paragraph-spacing', 'border-radius', 'border-width', 'spacing', 'padding', 'margin', 'gap', 'width', 'height', 'sizing']:
                if value != 0:
                    formatted_value = f"{value}px"
                else:
                    formatted_value = "0"
        elif isinstance(value, str):
            # Resolve Figma token aliases like {primitive.color.primary 100}
            def replace_ref(match):
                ref_path = match.group(1)
                clean_ref = "-".join([to_kebab_case(p) for p in ref_path.split('.')])
                return f"var(--sys-{clean_ref})"
            formatted_value = re.sub(r'\{([^}]+)\}', replace_ref, value)
        
        # Quote font families if they contain spaces
        if clean_path[-1] == 'font-family' and ' ' in formatted_value and not formatted_value.startswith(('"', "'")):
            formatted_value = f'"{formatted_value}"'
            
        css_lines.append(f"  {var_name}: {formatted_value};")
        
    css_lines.append("}")
    
    with open(css_path, 'w', encoding='utf-8') as f:
        f.write("\n".join(css_lines) + "\n")
        
    print(f"Generated {len(tokens)} CSS variables in {css_path}")

if __name__ == "__main__":
    main()
