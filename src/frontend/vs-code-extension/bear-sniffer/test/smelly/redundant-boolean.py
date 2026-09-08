import random

def divisible_by_two(integer: int) -> bool:
    return integer % 2 == 0

def divisible_by_three(integer: int) -> bool:
    if integer % 3 == 0:
        return True
    return False

def divisible_by_five(integer: int) -> bool:
    if integer % 5 == 0:
        return True
    else:
        return False 

def main() -> None:
    integer = random.randint(1, 100)

    divisibleByTwo = divisible_by_two(integer)
    divisibleByThree = divisible_by_three(integer)
    #divisibleByFive = divisible_by_five(integer)

    if divisible_by_five(integer):
        divisibleByFive = True
    else:
        divisibleByFive = False

    foo = False
    bar = 0

    # This shouldn't trigger the redundant if condition case because the if statement also assigns
    # to bar
    if divisibleByTwo:
        foo = True
        bar = 2
    else:
        foo = False
        bar = 0

    print(f"integer:            {integer}")
    print(f"divisible by two:   ", end="")
    if divisibleByTwo:
        print(True)
    else:
        print(False)

    print(f"divisible by three: {divisibleByThree}")
    print(f"divisible by five:  {divisibleByFive}")
    print(f"(foo, bar):         {(foo, bar)}")


if __name__ == "__main__":
    main()
