import csv
import json
import random

def extract_data():
    input_file = '../multimodal_validate.tsv'
    output_file = 'src/data/sample_data.json'
    
    real_samples = []
    fake_samples = []
    
    try:
        with open(input_file, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f, delimiter='\t')
            for row in reader:
                # normalise label
                # the prompt mentions "label (2_way_label: "true" = Real, everything else = Fake)"
                label_val = row.get('2_way_label') or row.get('label')
                
                label = "REAL" if label_val == "true" or label_val == "1" else "FAKE"
                
                # prefer hasImage=true and imgur/reddit
                has_image = row.get('hasImage', '') == 'true' or row.get('hasImage', '') == 'True' or row.get('hasImage', '') == '1'
                image_url = row.get('image_url', '')
                
                good_image = 'i.imgur.com' in image_url or 'i.redd.it' in image_url
                clean_title = row.get('clean_title', '')
                
                if len(clean_title.split()) >= 6:
                    item = {
                        'id': row.get('id', ''),
                        'author': row.get('author', ''),
                        'clean_title': clean_title,
                        'image_url': image_url,
                        'label': label,
                        'domain': row.get('domain', ''),
                        'hasImage': has_image,
                        'created_utc': row.get('created_utc', '')
                    }
                    
                    if good_image:
                        if label == "REAL":
                            real_samples.append((2, item)) # weight 2 for good image
                        else:
                            fake_samples.append((2, item))
                    else:
                        if label == "REAL":
                            real_samples.append((1, item))
                        else:
                            fake_samples.append((1, item))
                            
    except FileNotFoundError:
        print(f"Error: {input_file} not found.")
        return

    # Sort by weight (highest first) then random sample
    real_samples.sort(key=lambda x: (x[0], random.random()), reverse=True)
    fake_samples.sort(key=lambda x: (x[0], random.random()), reverse=True)
    
    selected_real = [item for w, item in real_samples[:20]]
    selected_fake = [item for w, item in fake_samples[:20]]
    
    combined = selected_real + selected_fake
    random.shuffle(combined)
    
    import os
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(combined, f, indent=2)
        
    print(f"Extracted {len(selected_real)} real and {len(selected_fake)} fake samples to {output_file}")

if __name__ == '__main__':
    extract_data()
