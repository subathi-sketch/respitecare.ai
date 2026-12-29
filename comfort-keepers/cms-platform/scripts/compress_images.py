import os
from PIL import Image

def compress_to_webp(file_path, target_size_kb=40):
    """
    Converts an image to WebP and compresses it to be around the target size.
    """
    try:
        # Determine target size
        if "hero" in file_path.lower():
            target_size_kb = 80  # Larger for heroes
        
        # Open the image
        img = Image.open(file_path)
        
        # Convert to RGB if necessary
        if img.mode in ("RGBA", "P"):
            # Keep transparency if it's a PNG that actually needs it? 
            # WebP supports it, so we can keep it.
            pass
        else:
            img = img.convert("RGB")
            
        base_path = os.path.splitext(file_path)[0]
        webp_path = base_path + ".webp"
        
        target_size_bytes = target_size_kb * 1024
        
        # Initial parameters
        quality = 90
        
        # Save as WebP with varying quality
        while quality > 20:
            img.save(webp_path, format="WEBP", quality=quality, optimize=True)
            current_size = os.path.getsize(webp_path)
            
            if current_size <= target_size_bytes:
                print(f"Converted {file_path} -> {webp_path}: {current_size/1024:.2f}KB (Quality: {quality})")
                return webp_path
            
            quality -= 5
            
        # If still too big, resize but keep it decent
        width, height = img.size
        min_width = 1200 if "hero" in file_path.lower() else 600
        
        while current_size > target_size_bytes and width > min_width:
            width = int(width * 0.9)
            height = int(height * 0.9)
            img = img.resize((width, height), Image.Resampling.LANCZOS)
            
            img.save(webp_path, format="WEBP", quality=40, optimize=True)
            current_size = os.path.getsize(webp_path)
            
            if current_size <= target_size_bytes:
                print(f"Resized and Converted {file_path} -> {webp_path}: {current_size/1024:.2f}KB")
                return webp_path

        print(f"Warning: Could not reach {target_size_kb}KB for {webp_path} without excessive downsizing. Final size: {current_size/1024:.2f}KB")
        return webp_path

    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return None

def main():
    images = [
        "public/assets/memory-care-hero.png",
        "public/assets/memory-care-local-story.png",
        "public/assets/memory_care_hero.png",
        "public/assets/respite-care-hero.png",
        "public/assets/respite-care-support.png",
        "public/assets/respite-care-team.png",
        "public/assets/respite-hero-lifestyle.png",
        "public/assets/respite-local-story.png",
        "public/assets/senior_man_hero.png",
        "public/assets/thinking-caregiver-clean.png",
        "public/assets/thinking_caregiver-removebg-preview.png",
        "public/assets/thinking_caregiver.png",
        "public/assets/uplifting-care.png",
        "public/assets/who-we-are-1.png",
        "public/assets/who-we-are-2.png",
        "public/assets/who-we-are-3.png",
        "public/images/comfortcare/in-home-care-faqs.jpg",
        "public/images/comfortcare/what-is-in-home-care.jpg",
        "public/what-is-veterans-home-care.webp"
    ]
    
    for img_path in images:
        if os.path.exists(img_path):
            webp_path = compress_to_webp(img_path)
            # Optionally remove the original if conversion was successful and it's not already webp
            if webp_path and not img_path.endswith(".webp"):
                os.remove(img_path)

if __name__ == "__main__":
    main()
