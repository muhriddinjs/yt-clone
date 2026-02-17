const Videos = ({ videos }) => {

  console.log(videos)

  return (
    <>
    {videos?.items?.map((item) => (
      <div key={item.id.videoId}>
        <img src={item.snippet.thumbnails.medium.url} alt="" />
        <p style={{marginBottom: '20px'}}>{item.snippet.title}</p>
      </div>
    ))}
    </>
  )
}

export default Videos
 