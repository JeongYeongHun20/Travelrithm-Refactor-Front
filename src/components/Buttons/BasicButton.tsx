'use client';
import { Button } from "@mui/material"
import { MouseEventHandler } from "react";

export type BasicButton = {
    onClick: MouseEventHandler<HTMLButtonElement>
}

const BasicButton = (props : BasicButton) => {
    return(
        <Button onClick={props.onClick}>
            클릭
        </Button>
    )
}

export default BasicButton