import { Box } from "@mui/material";
import { ChannelCard, Loader, VideoCard } from "../";

const Videos = ({ videos }) => {
  // console.log(videos.items);
  if(!videos?.items?.length) return <Loader/>

  return (
    <Box
      display="grid"
      gridTemplateColumns={{
        xs: "1fr",
        sm: "repeat(2, 1fr)",
        md: "repeat(3, 1fr)",
        lg: "repeat(4, 1fr)",
      }}
      gap={2}
      width="100%"
    >
      {videos?.items?.map((item, idx) => (
        <Box key={idx}>
          {item.id.videoId && <VideoCard video={item} />}
          {item.id.channelId && <ChannelCard video={item} />}
        </Box>
      ))}
    </Box>
  );
};

export default Videos;
