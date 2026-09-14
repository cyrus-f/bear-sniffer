import random
from time import sleep
import sys

def main():
    print("I <3 GAMBLING") # I LOVE GAMBLING!!!
    while True:
        loop = input("Pull lever? [y/n]") 

        if loop.lower() != "y" and loop != "":
            print("I <3 GAMBLING")

        slot1 = random.randint(1, 10)
        slot2 = random.randint(1, 10)
        slot3 = random.randint(1, 10)

        DELAY = 0.3
        print(f"{slot1:2d}", end="")
        sys.stdout.flush()
        sleep(DELAY)

        print(f" {slot2:2d}", end="")
        sys.stdout.flush()
        sleep(DELAY)

        print(f" {slot3:2d}")
        sys.stdout.flush()
        sleep(DELAY)

        if slot1 == 7:
            if slot2 == 7:
                if slot3 == 7:
                    print("Winner!!!")



if __name__ == "__main__":
    main()
