import random


def main() -> None:
    string = "".join(str(i) for i in range(0, random.randint(1, 100)))

    print("Loop 1")
    for i in range(len(string)):
        print(f"{i}: {string[i]}")

    print("\nLoop 2")
    for i,c in enumerate(string):
        print(f"{i}: {c}")

    print("\nLoop 3")
    i = 0
    for c in string:
        print(f"{i}: {c}")
        i += 1


if __name__ == "__main__":
    main()
