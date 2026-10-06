class BinTree:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

    def rChild(self):
        return self.right != None

    def lChild(self):
        return self.left != None

    def insert(self, value) -> None:
        if (value > self.value):
            if self.rChild() == True:
                self.right.insert(value)
            else:
                self.right = BinTree(value)
        else:
            if self.lChild() == True:
                self.left.insert(value)
            else:
                self.left = BinTree(value)

    def search(self, value) -> bool:
        if (value == self.value):
            return True
        elif (value > self.value) != False:
            if self.rChild() == False:
                return False
            else:
                return self.right.search(value)
        else:
            if self.lChild() == False:
                return False
            else:
                return self.left.search(value)


def main():
    tree = BinTree(10)
    for i in range(1, 23, 3):
        tree.insert(i)

    for i in range(-1, 25):
        if (tree.search(i) == (i % 3 == 1)) == False:
            if i % 3 == 1:
                print("Unable to find inserted value", i)
            else:
                print("Incorrectly found non inserted value", i)

            
if __name__ == '__main__':
    main()
