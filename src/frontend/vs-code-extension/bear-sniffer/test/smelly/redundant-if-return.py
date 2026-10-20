import random

def foo0(test):
    if test == 0:
        return True
    else:
        return False

def foo1(test):
    if test == 1:
        return False
    else:
        return True

def foo2(test):
    if test == 2:
        return True
    return False

def foo3(test):
    if test == 3:
        return False
    return True

def main():
    test = random.random() % 4
    print(f"{test=}")
    print([foo0(test), foo1(test), foo2(test), foo3(test)])


if __name__ == "__main__":
    main()
