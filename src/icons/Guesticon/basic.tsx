import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function Basicguest() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar src="/broken-image.jpg" sx={{width:'24px', height:'24px'}}/>
    </Stack>
  );
}