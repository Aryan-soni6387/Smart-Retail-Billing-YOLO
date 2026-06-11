from yolo_model import run_detection_model , run_classification_model
from mapping_function import map_func , annotation
import json

image_path = "../testimage/testimage.jpg"


print("Image path received:", image_path)


detection = run_detection_model(image_path)
item_list = run_classification_model(image_path,detection)
Processed_list = map_func(item_list)
annotation(item_list , image_path)
result_list = [{"product" : detail["name"] , "qty" : detail["quantity"] , "price" : detail["price"]} for detail in Processed_list.values()]
print(result_list)
with open("../src/products.json", "w") as f:
    json.dump(result_list, f, indent=4)


