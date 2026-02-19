import { Box, Stack } from "@mui/material";
import {ChannelCard, VideoCard} from '../'

const Videos = ({ videos }) => {
  console.log(videos.items);

  return (
    <Box
      width={"100%"}
      gap={2}
      display={'grid'}
      gridTemplateColumns={'repeat(4, 1fr)'}
    >
      {videos?.items?.map((item) => (
        <Box key={item.id.videoId}>
          {item.id.videoId && <VideoCard video={item} />}
          {item.id.channelId && <ChannelCard video={item} />}
        </Box>
      ))}
    </Box>
  );
};

export default Videos;
