import { useEffect, useRef, RefObject } from 'react'
import '../style/GameController.css'

import { Action, actionForKey, actionIsDrop } from './business/Input'
import { playerController } from './business/PlayerController'

import { useDropTime } from './hooks/useDropTime'
import { useInterval } from './hooks/useInterval'

interface GameControllerProps {
    board: any
    gameStats: any
    player: any
    setGameOver: (v: any) => void
    setPlayer: (v: any) => void
    paused?: boolean
    controllerRef?: RefObject<HTMLInputElement>
}

const GameController = ({
    board,
    gameStats,
    player,
    setGameOver,
    setPlayer,
    paused,
    controllerRef,
}: GameControllerProps) => {
    const dropTimeResult = useDropTime({ gameStats }) as [number | null, () => void, () => void]
    const [dropTime, pauseDropTime, resumeDropTime] = dropTimeResult

    // Sync external pause state from the button in BoardPage
    useEffect(() => {
        if (paused) {
            pauseDropTime()
        } else {
            resumeDropTime()
        }
    }, [paused])

    // Internal ref to the hidden input element
    const inputRef = useRef<HTMLInputElement | null>(null)

    // Callback ref: assign to internal ref and also to external controllerRef if provided
    const setRef = (el: HTMLInputElement | null) => {
        inputRef.current = el
        if (controllerRef) {
            // @ts-ignore – assign to mutable ref
            controllerRef.current = el
        }
        if (el) el.focus()
    }

    // Re-focus hidden input when paused changes so keyboard control is restored
    useEffect(() => {
        inputRef.current?.focus()
    }, [paused])

    useInterval(() => {
        handleInput({ action: Action.SlowDrop })
    }, dropTime)

    const onKeyUp = ({ code }: { code: string }) => {
        const action = actionForKey(code)
        if (actionIsDrop(action)) resumeDropTime()
    }

    const onKeyDown = ({ code }: { code: string }) => {
        const action = actionForKey(code)

        if (action === Action.Pause) {
            if (dropTime) {
                pauseDropTime()
            } else {
                resumeDropTime()
            }
        } else if (action === Action.Quit) {
            setGameOver(true)
        } else {
            // FIX PAUSE WHEN HOLD DROP
            if (actionIsDrop(action) && action !== Action.SlowDrop)
                pauseDropTime()
            if (!dropTime) {
                return
            }
            handleInput({ action })
        }
    }

    const handleInput = ({ action }: { action: any }) => {
        playerController({
            action,
            board,
            player,
            setPlayer,
            setGameOver,
        })
    }

    return (
        <input
            className="GameController"
            type="text"
            ref={setRef}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            autoFocus
            readOnly
        />
    )
}

export default GameController
