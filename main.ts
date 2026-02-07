loops.forever(function () {
    while (blocks.testForBlock(WATER, pos(0, -1, 0))) {
        blocks.fill(
        PACKED_ICE,
        posCamera(-1, -1, -1),
        posCamera(1, 1, 1),
        FillOperation.Replace
        )
    }
})
