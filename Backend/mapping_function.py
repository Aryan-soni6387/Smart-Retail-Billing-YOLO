import pandas as pd
import cv2



data_base = pd.read_json("StoreDataBase.json")



def map_func(detections):
    total = 0
    items = {}
    for det in detections:
        cur_item = det["label"]
        if cur_item in data_base:
            item_data = data_base[cur_item]
            name = item_data["name"]
            sku = item_data["sku"]
            price = item_data["price"]
            if cur_item in items:

                items[cur_item]["quantity"]+=1
                total+=price 
            else:
                total += price 
                items[cur_item] = { "name" : name ,  "sku" : sku , "price" : price , "quantity" : 1}
        else:
            items[cur_item] = {"name" : cur_item , "sku" : "UNKNOWN" , "price" : 0 , "quantity" : 1 }
    print("mapping_done")
    return items 

def annotation(detections, image_path):
    image = cv2.imread(image_path)
    for det in detections:
        x1, y1, x2, y2 = map(int, det["bbox"]) 
        cv2.rectangle(image ,(x1 , y1),(x2 , y2), (0 , 255 , 0), 2)
        cv2.putText(image, det["label"], (x1+20, y1+20), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
    cv2.imwrite("../src/assets/detection-icon.jpg",image)
    print("annotation_done")


