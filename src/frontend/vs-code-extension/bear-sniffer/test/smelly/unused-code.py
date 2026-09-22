def foo(x):
    if x:
        return 1
        print('dead1')
        print('dead2')
    else:
        return 2
    print('after if')

def bar():
    for i in range(10):
        break
        print('unreachable')
