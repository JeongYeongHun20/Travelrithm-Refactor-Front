import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import Stack from '@mui/material/Stack';

export default function Planbuckets() {
    return (
      <Stack direction="row" spacing={1}>
        <IconButton color="primary" aria-label="add to shopping cart">
          <AddShoppingCartIcon />
        </IconButton>
      </Stack>
    );
  }