namespace SpriteKind {
    export const Hero = SpriteKind.create()
    export const Coin = SpriteKind.create()
    //  1. Create the player sprite using SpriteKind (Hero)
    export const player_sprite = sprites.create(img`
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
     `, SpriteKind.Hero)
    controller.moveSprite(SpriteKind.player_sprite)
    SpriteKind.player_sprite.setStayInScreen(true)
    //  2. Create sprite Coin (Coin)
    export const coin_sprite = sprites.create(img`
    . . . b b b . .
    . . b 5 5 5 b .
    . b 5 d 3 d 5 b
    . b 5 1 5 3 5 b
    . c d 1 5 3 5 c
    . c d d 1 d 5 c
    . . f d d d f .
    . . . f f f . .
    `, SpriteKind.Coin)
    SpriteKind.coin_sprite.setPosition(randint(10, 150), randint(10, 110))
}

//  3. Increase score when Hero touches Coin
sprites.onOverlap(SpriteKind.Hero, SpriteKind.Coin, function on_overlap(sprite: Sprite, otherSprite: Sprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
