from ultralytics import YOLO
import numpy as np
import cv2




detection_model = YOLO("detec.pt")
classification_model = YOLO("training_classification.pt")



def run_detection_model(image_path):
    result = detection_model(image_path,)
    detection = []
    for i in result:
        for box in i.boxes:
            bbox = box.xyxy[0].tolist()
            detection.append({"bbox": bbox})
    print("detection_done")
    return detection



def run_classification_model(image_path , detection):
    image = cv2.imread(image_path)
    item_list = []
    for i in detection:
        x1 , y1 , x2 , y2 = i["bbox"]
        x1, y1, x2, y2 = map(int, [x1, y1, x2, y2])
        cropped = image[y1:y2, x1:x2]
        if isinstance(cropped, np.ndarray):
            cropped = cv2.cvtColor(cropped, cv2.COLOR_BGR2RGB)
        result = classification_model(cropped , verbose = False)
        cls = int(result[0].probs.top1)
        label = result[0].names[cls]
        confidence = float(result[0].probs.top1conf)
        item_list.append({"label": label , "confidence" : confidence , "bbox" : i["bbox"]})
    print("classification_done")
    return item_list



