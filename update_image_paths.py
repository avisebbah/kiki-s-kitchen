#!/usr/bin/env python3
import os
import re

# Mapping of URLs to local filenames
url_to_filename = {
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/cvrUPqDIaMRimskf.jpg": "cvrUPqDIaMRimskf.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/DHzmYtThaLRJtOnp.jpg": "DHzmYtThaLRJtOnp.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/QoVEHTpXJwqgkCIS.jpg": "QoVEHTpXJwqgkCIS.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/fRFXGbAOpNcPMRCq.jpg": "fRFXGbAOpNcPMRCq.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/jUikNAMkeuxCermb.jpg": "jUikNAMkeuxCermb.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/DufHFkQojUtEULDi.jpg": "DufHFkQojUtEULDi.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/lvKAQcJJMaCJXZpy.png": "lvKAQcJJMaCJXZpy.png",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/pwCmKRISIHLRHmiF.jpeg": "pwCmKRISIHLRHmiF.jpeg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/etrFfjwBBLnEMUkW.jpeg": "etrFfjwBBLnEMUkW.jpeg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/VCnwzKyqpxiGrOlA.jpg": "VCnwzKyqpxiGrOlA.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/osGsEOAxHHbmoSAV.jpeg": "osGsEOAxHHbmoSAV.jpeg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/wPUvHwZONWYRtriV.jpg": "wPUvHwZONWYRtriV.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/xCSsskOqjezaUYNf.jpg": "xCSsskOqjezaUYNf.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/xXKfxhWudYTbckwx.jpg": "xXKfxhWudYTbckwx.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/xMTiOJpcnBikOAay.jpg": "xMTiOJpcnBikOAay.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/RrOJtbUwTgAbeOJZ.png": "RrOJtbUwTgAbeOJZ.png",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/GSSZRxrhGQtquDSV.jpg": "GSSZRxrhGQtquDSV.jpg",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/GxCGCxqlFVuanWjb.png": "GxCGCxqlFVuanWjb.png"
}

def update_file_content(filepath):
    """Update image URLs in a file to use local paths"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Replace each URL with local path
        for url, filename in url_to_filename.items():
            content = content.replace(url, f"/images/{filename}")
        
        # Write back if content changed
        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✓ Updated: {filepath}")
            return True
        else:
            print(f"- No changes: {filepath}")
            return False
            
    except Exception as e:
        print(f"✗ Error updating {filepath}: {e}")
        return False

# Update all files in the assets directory and index.html
base_dir = "/home/ubuntu/kiki-kitchen-vercel"
files_updated = 0

# Update index.html
if update_file_content(os.path.join(base_dir, "index.html")):
    files_updated += 1

# Update all files in assets directory
assets_dir = os.path.join(base_dir, "assets")
if os.path.exists(assets_dir):
    for filename in os.listdir(assets_dir):
        filepath = os.path.join(assets_dir, filename)
        if os.path.isfile(filepath):
            if update_file_content(filepath):
                files_updated += 1

print(f"\nCompleted! Updated {files_updated} files with local image paths.")

