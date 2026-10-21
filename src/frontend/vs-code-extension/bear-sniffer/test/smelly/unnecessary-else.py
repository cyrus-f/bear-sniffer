import random

# An unnecessary else is an else in an if-else statement, where the if block contains a jump
# statement that is always executed. The jump statements are as follow:
# return, break, continue, raise
def main():
    r = random.randint(1, 10)
    print(f"{r=}")

    # No unnecessary else
    print("Is r one?")
    if r == 1:
        print(f"Yes!")
        return
    print(f"no...")
    print(f"decreasing")
    r -= 1        

    # Return unnecessary else
    print("Is r one?")
    if r == 1:
        print(f"Yes!")
        return
    else:
        print(f"no...")
        print(f"decreasing")
        r -= 1        

    while True:
        # continue unnecessary else
        if r % 2 == 0:
            print("even!")
            print(f"decreasing")
            r -= 1
            continue
        else:
            print("odd") 

        # break unnecessary else
        print("Is r one?")
        if r == 1:
            break
        else:
            print(f"no...")

        print(f"decreasing")
        r -= 1

    # raise unnecessary else
    if r != 1:
        raise Exception("r still not one...")
    else:
        print(f"Yes!")

    return
        

if __name__ == "__main__":
    main()
