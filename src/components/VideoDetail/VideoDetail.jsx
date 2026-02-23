import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ApiService } from "../../service/api.service";
import { Avatar, Box, Chip, Stack, Typography } from "@mui/material";
import ReactPlayer from "react-player";
import {
  CheckCircle,
  FavoriteOutlined,
  MarkChatRead,
  Tag,
  Visibility,
} from "@mui/icons-material";
import Videos from "../Videos/Videos";

const VideoDetail = () => {
  const [videoDetail, setVideoDetail] = useState(null);
  const [relatedVideo, setRelatedVideo] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await ApiService.fetching(
          `videos?part=contentDetails%2Csnippet%2Cstatistics&id=${id}`,
        );
        setVideoDetail(data?.items[0]);

        const relatedData = await ApiService.fetching(
          `search?part=snippet&relatedToVideoId=${id}&type=video&maxResults=50`,
        );
        setRelatedVideo(relatedData);
      } catch (error) {
        console.log(error);
      }
    };
    getData();
  }, [id]);

  if (!videoDetail?.snippet) return "Loading...";
  const {
    snippet: { title, channelId, channelTitle, description, tags, thumbnails },
    statistics: { viewCount, likeCount, commentCount },
  } = videoDetail;

  console.log("boglik videolar: ", relatedVideo);

  return (
    <Box minHeight={"90vh"} mb={10}>
      <Box display={"flex"}>
        <Box width={{ sx: "100%", md: "75%" }}>
          <ReactPlayer
            width={"100%"}
            url={`https://www.youtube.com/watch?v=${id}`}
            className="react-player"
            controls
          />
          {videoDetail.snippet.tags.map((item, idx) => (
            <Chip
              key={idx}
              label={item}
              sx={{ marginTop: "10px", ml: "10px", cursor: "pointer " }}
              deleteIcon={<Tag />}
              onDelete={() => {}}
              variant="outlined"
            />
          ))}
          <Typography variant="h5" fontWeight={"bold"} p={2}>
            {videoDetail.snippet.title}
          </Typography>
          <Typography variant="subtitle2" p={2} sx={{ opacity: "0.7" }}>
            {videoDetail.snippet.description}
          </Typography>
          <Stack>
            <Stack>
              <Visibility />
              {parseInt(videoDetail.statistics.viewCount).toLocaleString()}{" "}
              views
            </Stack>
            <Stack>
              <FavoriteOutlined />
              {parseInt(videoDetail.statistics.likeCount).toLocaleString()}{" "}
              likes
            </Stack>
            <Stack>
              <MarkChatRead />
              {parseInt(
                videoDetail.statistics.commentCount,
              ).toLocaleString()}{" "}
              comments
            </Stack>
          </Stack>
          <Stack direction={"row"} py={1} px={2}>
            <Stack
              direction={"row"}
              alignItems={"center"}
              gap={"5px"}
              marginTop={"5px"}
            >
              <Avatar
                alt={videoDetail.snippet.channelTitle}
                src={videoDetail.snippet.thumbnails.default.url}
              />
              <Typography variant="subtitle2" color="gray">
                {videoDetail.snippet.channelTitle}
                <CheckCircle
                  sx={{ fontSize: "16px", ml: "5px", color: "gray" }}
                />
              </Typography>
            </Stack>
          </Stack>
        </Box>
        <Box width={{ sx: "100%", md: "25%" }}>
          <Videos videos={relatedVideo && relatedVideo}/>
        </Box>
      </Box>
    </Box>
  );
};

export default VideoDetail;
