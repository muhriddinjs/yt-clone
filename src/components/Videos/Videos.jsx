import { Box, Stack } from "@mui/material";
import {VideoCard} from '../'

const Videos = ({ videos }) => {
  console.log(videos.items);

  return (
    <Stack
      width={"100%"}
      direction={"row"}
      flexWrap={"wrap"}
      justifyContent={"start"}
      alignItems={"center"}
      gap={2}
    >
      {videos?.items?.map((item) => (
        <Box key={item.id.videoId}>
          {item.id.videoId && <VideoCard video={item} />}
        </Box>
        // <div >
        //   <img src={item.snippet.thumbnails.medium.url} alt="" />
        //   <p style={{ marginBottom: "20px" }}>{item.snippet.title}</p>
        // </div>
      ))}
    </Stack>
  );
};

export default Videos;
