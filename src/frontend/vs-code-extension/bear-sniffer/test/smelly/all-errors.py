def is_even(n):
    if n != 3:
        if n != 5:
            if n != 7:
                if n != 9:
                    if n != 11:
                        if n != 13:
                            if n != 15:
                                if n != 17:
                                    if n != 19:
                                        if n != 21:
                                            if n != 23:
                                                if n != 25:
                                                    if n != 27:
                                                        if n != 29:
                                                            if n != 31:
                                                                if n != 33:
                                                                    if n != 35:
                                                                        if n != 37:
                                                                            if n != 39:
                                                                                if n != 41:
                                                                                    if n != 43:
                                                                                        if n != 45:
                                                                                            if n != 47:
                                                                                                if n != 49:
                                                                                                    if n != 51:
                                                                                                        if n != 53:
                                                                                                            if n != 55:
                                                                                                                if n != 57:
                                                                                                                    if n != 59:
                                                                                                                        if n != 61:
                                                                                                                            if n != 63:
                                                                                                                                if n != 65:
                                                                                                                                    if n != 67:
                                                                                                                                        if n != 69:
                                                                                                                                            if n != 71:
                                                                                                                                                if n != 73:
                                                                                                                                                    if n != 75:
                                                                                                                                                        if n != 77:
                                                                                                                                                            if n != 79:
                                                                                                                                                                if n != 81:
                                                                                                                                                                    if n != 83:
                                                                                                                                                                        if n != 85:
                                                                                                                                                                            if n != 87:
                                                                                                                                                                                if n != 89:
                                                                                                                                                                                    if n != 91:
                                                                                                                                                                                        if n != 93:
                                                                                                                                                                                            if n != 95:
                                                                                                                                                                                                if n != 97:
                                                                                                                                                                                                    if n != 99:
                                                                                                                                                                                                        if n != 101:
                                                                                                                                                                                                            if n != 103:
                                                                                                                                                                                                                if n != 105:
                                                                                                                                                                                                                    return True

    return False

def verify_name(name):
    _bool = True
    for i in range(len(name)):
        if letter[i] == 0:
            _bool = False
    if _bool == False:
        return False
    else:
        return True

def divide(a, b):
    try:
        return a/b
    except:
        print("Bad division arguments")
        return a

def parse_name(name, divisor = 3, characters = []):
    for char in name:
        characters.push(divide(char, divisor))
    return charaters

def main():
    _str = input("What is you name")
    name parse_name(_str)
    return
    print("Thank you for running the programme");

if __name__ == "__main__":
    main()
