import React from "react";
import { exractM3u8Url } from "./extractM3U8url";
import { UncontrolledDropdown, DropdownToggle, DropdownMenu } from "reactstrap";

const QualityChange = ({url,setQualityChange,qualityControl,setQualityControl, setBoolean, inputValue}) => {
  const [selected, setSelected] = React.useState("720");
  const [showDropdown, setShowDropdown] = React.useState(false);

  const fetchM3U8Manifest = async (url) => {
    exractM3u8Url(url);
    fetch(url)
      .then((res) => res.text())
      .then((manifest) => parseM3U8Manifest(manifest));
  };
  function parseM3U8Manifest(data) {
    const lines = data.split("\n");
    const qualityUrl = [];
    const qualityOptions = [];
    lines.forEach((line) => {
      if (line?.startsWith("#EXT-X-STREAM-INF")) {
        // Example line: "#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360,CODECS=..."
        const regex = /BANDWIDTH=(\d+).*RESOLUTION=(\d+x\d+)/;
        const match = line.match(regex);
        if (match) {
          const resolution = match[2];
          qualityOptions.push(resolution);
        }
      } else if (line.includes(".m3u8")) {
        qualityUrl.push(line);
      }
    });
    setQualityControl({ qualityUrl, qualityOptions, url });
  }

  React.useEffect(() => {
    fetchM3U8Manifest(url);
  }, [url]);

  const HandleQuality = (value, newQuality) => {
    if(inputValue){
      setBoolean(false)
    }
    if (qualityControl.qualityOptions[newQuality]) {
      setQualityChange(qualityControl.qualityUrl[newQuality]);
      setSelected(value.slice(4).split("x"));
      setShowDropdown(false);
      
    }
  };

  return (
    <div>
      <UncontrolledDropdown className="mt-2" direction="up">
        <DropdownToggle
          onClick={() => setShowDropdown(true)}
          color="#383386"
          style={{ color: "white", marginBottom: "10px", fontSize: "0.9rem" }}
        >
        {!selected ==="720"? selected : selected.concat("p")}
        </DropdownToggle>
        &nbsp;
        {showDropdown && (
          <DropdownMenu>
            {qualityControl?.qualityOptions?.map((q, i) => {
              return (
                <div
                  className="quality-change"
                  onClick={() => HandleQuality(q, i)}
                >
                  {q.slice(4).split("x")}p
                </div>
              );
            })}
          </DropdownMenu>
        )}
      </UncontrolledDropdown>
    </div>
  );
};

export default QualityChange;
