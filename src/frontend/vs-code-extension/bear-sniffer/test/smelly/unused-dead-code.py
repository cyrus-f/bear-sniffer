import random

def foo1():
    r = random.randint(1, 10)
    print(f"{r=}")
    if r % 2:
        print("even")
        return "even"    
        r += 1
        print("this will never run!")

    print("odd")
    print("this will run!")
    return "odd"

def foo2():
    ret = None
    while True:
        r = random.randint(1, 10)

        if r % 3 == 0:
            ret = "r=0"
            break

        if r % 3 == 1:
            ret = "r=1"
            break

        ret = "r=2"
        break
        print("I love writing statements that won't run")

    print(f"{ret=}")
    return ret
            
    
def foo3():
    steps = 0
    while True:
        r = random.randint(1, 10)
        steps += 1

        if r % 2 != 0:
            continue
            print("I love writing statements that won't run")

        if r % 5 != 0:
            continue
        break

    print(f"{steps=}")
    return steps

def foo4():
    r = random.randint(1, 10)
    try:
        if  r % 3 == 0:
            raise Exception("r=0")

        if  r % 3 == 1:
            raise Exception("r=1")

        raise Exception("r=1")
        print("I love writing statements that won't run")
    except:
        print("caught")


def main():
    print("foo1")
    foo1()
    print("foo2")
    foo2()
    print("foo3")
    foo3()
    print("foo4")
    foo4()

if __name__ == "__main__":
    main()
