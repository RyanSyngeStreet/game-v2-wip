function reposition_bullet_hitbox_1_2 () {
    bullet_hitbox_1 = game.createSprite(0, randint(0, 5))
    if (bullet_hitbox_1.isTouching(bullet)) {
    	
    } else {
        bullet_hitbox_1.delete()
        reposition_bullet_hitbox_1_1()
    }
}
input.onButtonPressed(Button.A, function () {
    item.change(LedSpriteProperty.Y, -1)
    bullet.change(LedSpriteProperty.Y, -1)
    bullet_hitbox_1.change(LedSpriteProperty.Y, -1)
})
function reposition_bullet_hitbox_1_1 () {
    bullet_hitbox_1 = game.createSprite(0, randint(0, 5))
    if (bullet_hitbox_1.isTouching(bullet)) {
    	
    } else {
        bullet_hitbox_1.delete()
        reposition_bullet_hitbox_1_2()
    }
}
function reposition_bullet_2 () {
    bullet = game.createSprite(0, randint(0, 5))
    if (bullet.isTouching(item)) {
    	
    } else {
        bullet.delete()
        reposition_bullet_1()
    }
}
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 2; index++) {
        for (let index = 0; index < 5; index++) {
            basic.pause(100)
            bullet.change(LedSpriteProperty.X, 1)
        }
        basic.pause(100)
        bullet.change(LedSpriteProperty.X, -5)
    }
})
input.onButtonPressed(Button.B, function () {
    item.change(LedSpriteProperty.Y, 1)
    bullet.change(LedSpriteProperty.Y, 1)
    bullet_hitbox_1.change(LedSpriteProperty.Y, 1)
})
function reposition_bullet_1 () {
    bullet = game.createSprite(0, randint(0, 5))
    if (bullet.isTouching(item)) {
    	
    } else {
        bullet.delete()
        reposition_bullet_2()
    }
}
let bullet_hitbox_1: game.LedSprite = null
let bullet: game.LedSprite = null
let item: game.LedSprite = null
game.setLife(3)
item = game.createSprite(0, randint(0, 5))
bullet = game.createSprite(0, randint(0, 5))
if (bullet.isTouching(item)) {
	
} else {
    bullet.delete()
    reposition_bullet_1()
}
bullet_hitbox_1 = game.createSprite(0, randint(0, 5))
if (bullet_hitbox_1.isTouching(item)) {
	
} else {
    bullet_hitbox_1.delete()
    reposition_bullet_hitbox_1_1()
}
game.setScore(0)
basic.pause(1000)
let enemy_item_1 = game.createSprite(5, randint(0, 5))
for (let index = 0; index < 3; index++) {
    if (enemy_item_1.isTouching(bullet)) {
        enemy_item_1.delete()
    }
    enemy_item_1.change(LedSpriteProperty.X, -1)
    if (enemy_item_1.isTouching(bullet)) {
        enemy_item_1.delete()
    }
    basic.pause(500)
    if (enemy_item_1.isTouching(bullet)) {
        enemy_item_1.delete()
    }
    basic.pause(1)
}
if (enemy_item_1.isTouching(item)) {
    enemy_item_1.delete()
    game.removeLife(3)
}
if (enemy_item_1.isDeleted()) {
	
} else {
    enemy_item_1.delete()
    game.removeLife(3)
}
basic.pause(randint(500, 1000))
