import { Box, Button, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { colors } from "../../constants/colors";
import { Category, Videos } from "../";
import { ApiService } from "../../service/api.service";

const Main = () => {
  const [selectedCategory, setSelectedCategory] = useState("New");
  const [videos, setVideos] = useState([]);

  const selectedCategoryHandler = (category) => setSelectedCategory(category);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await ApiService.fetching(
          `search?part=snippet&q=${selectedCategory}&type=video&maxResults=50`,
        );
        setVideos(data);
      } catch (error) {
        console.log(error)
      }
    };
    getData();

    // ApiService.fetching('search').then(data => console.log(data));
  }, [selectedCategory]);

  return (
    <Stack>
      <Category
        selectedCategoryHandler={selectedCategoryHandler}
        selectedCategory={selectedCategory}
      />
      <Box height={"90vh"} px={8} py={4}>
        <Typography variant={"h4"} fontWeight={"bold"} mb={"2"}>
          {selectedCategory}{" "}
          <span style={{ color: colors.secondary }}>videos</span>
        </Typography>
        <Videos videos={videos} />
        {/* {videos?.items?.map((item) => (
          <h3 style={{margin: '15px 0'}} key={item.id.videoId}>{item.snippet.title}</h3>
        ))} */}
      </Box>
    </Stack>
  );
};

export default Main;
