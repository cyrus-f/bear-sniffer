try:
    open("data.txt")
except:
    pass

try:
    open("data.txt")
except Exception:
    print("failed")
