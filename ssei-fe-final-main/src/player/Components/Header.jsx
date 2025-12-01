import { Input, InputGroup, Button } from "reactstrap";

const Header = ({setInputValue, inputValue, HandleVideoUrl}) => {
  return (
    <div className="header-title">
      <div className="row header-description">
        <div className="col" xl={24} lg={24} md={24} sm={24} xs={24}>
          <h5 className="title">
            Test M3U8, DASH streams with Free HTML5 Player
          </h5>
          <h6 className="sub-title">
            Test your HLS (M3U8), DASH stream urls with our faster HTML5 player
          </h6>
        </div>
        <div className="col" span={5} />
        <div className="col" xl={14} lg={16} md={24} sm={24} xs={24}>
          <InputGroup>
            <Input
              onChange={(e) => setInputValue(e.target.value)}
              value={inputValue}
              placeholder="enter your video url"
            />
            <Button onClick={HandleVideoUrl} color="dark">
              <b>Click</b>
            </Button>
          </InputGroup>
        </div>
        <div className="col" span={5} />
      </div>
    </div>
  );
};

export default Header;
