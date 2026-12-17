@namespace
class SpriteKind:
    Hero = SpriteKind.create()
    Coin = SpriteKind.create()

    # 1. Create the player sprite using SpriteKind (Hero)
    player_sprite = sprites.create(img("""
    . . . . . f f f f f f . . . . .
    . . . f f e e e e f 2 f . . . .
    . . f f e e e e f 2 2 2 f . . .
    . . f e e e f f e e e e f . . .
    . . f f f f e e 2 2 2 2 e f . .
    . . f e 2 2 2 f f f f e 2 f . .
    . f f f f f f f e e e f f f . .
    . f f e 4 4 e b f 4 4 e e f . .
    . f e e 4 d 4 1 f d d e f . . .
    . . f e e e e e d d d f . . . .
    . . . . f 4 d d e 4 e f . . . .
    . . . . f e d d e 2 2 f . . . .
    . . . f f f e e f 5 5 f f . . .
    . . . f f f f f f f f f f . . .
    . . . . f f . . . f f f . . . .
     """), SpriteKind.Hero)
    controller.move_sprite(player_sprite)
    player_sprite.set_stay_in_screen(True)

    # 2. Create sprite Coin (Coin)
    coin_sprite = sprites.create(img("""
    . . . b b b . .
    . . b 5 5 5 b .
    . b 5 d 3 d 5 b
    . b 5 1 5 3 5 b
    . c d 1 5 3 5 c
    . c d d 1 d 5 c
    . . f d d d f .
    . . . f f f . .
    """), SpriteKind.Coin)
    coin_sprite.set_position(randint(10, 150), randint(10, 110))
    
# 3. Increase score when Hero touches Coin
def on_overlap(sprite, otherSprite):
     info.change_score_by(1)
     otherSprite.set_position(randint(10, 150), randint(10, 110))

sprites.on_overlap(SpriteKind.Hero, SpriteKind.Coin, on_overlap )