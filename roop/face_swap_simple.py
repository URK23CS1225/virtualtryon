#!/usr/bin/env python3
import sys
import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

import cv2
import roop.globals
from roop.processors.frame.face_swapper import process_image, pre_check
from roop.face_analyser import get_one_face

if __name__ == '__main__':
    if len(sys.argv) != 4:
        print("Usage: python face_swap_simple.py <source> <target> <output>")
        sys.exit(1)
    
    source_path = sys.argv[1]
    target_path = sys.argv[2]
    output_path = sys.argv[3]
    
    # Set globals
    roop.globals.source_path = source_path
    roop.globals.target_path = target_path
    roop.globals.output_path = output_path
    roop.globals.execution_providers = ['CPUExecutionProvider']
    roop.globals.many_faces = False
    roop.globals.reference_face_position = 0
    roop.globals.similar_face_distance = 0.85
    
    print(f"Processing: {source_path} -> {target_path} -> {output_path}")
    
    # Check faces
    source_img = cv2.imread(source_path)
    target_img = cv2.imread(target_path)
    
    source_face = get_one_face(source_img)
    target_face = get_one_face(target_img)
    
    print(f"Source face detected: {source_face is not None}")
    print(f"Target face detected: {target_face is not None}")
    
    if source_face is None:
        print("ERROR: No face detected in source image!")
        sys.exit(1)
    
    if target_face is None:
        print("WARNING: No face detected in target image. Output will be same as target.")
    
    # Check if model exists
    if not pre_check():
        print("Pre-check failed - downloading model...")
    
    # Process the image
    process_image(source_path, target_path, output_path)
    print("Done!")
