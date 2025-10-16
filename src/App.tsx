import Hello from "./Hello/Hello";
import ProfileCard from "./ProfileCard/ProfileCard";
import Tool from "./tool/Tool";

function App() {
  return (
    <div>
      <ProfileCard
        avatar="https://scontent-dus1-1.xx.fbcdn.net/v/t39.30808-6/362947783_9749629945078495_1592742490058667966_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=mIceYXNPqZEQ7kNvwHCpP8q&_nc_oc=AdkISg8RdlH6_PEK0Jl_ioHN_5mLoJtKEYHYOiukpgCMdpVz5wpR_CdhmbJkIAcj6pb-1a_ZmMe1wAkx2tBVFoLT&_nc_zt=23&_nc_ht=scontent-dus1-1.xx&_nc_gid=ujvy_hW2AxVTeStYPhlFrA&oh=00_AfepybQxaODw5AGgL8youW-iLki8ZCL0MYsVSxk9N0gaEA&oe=68F71DE5"
        name="Aider Dudakov"
        description="Student"
      />
      <Tool />
      <Hello />
    </div>
  );
}

export default App;
