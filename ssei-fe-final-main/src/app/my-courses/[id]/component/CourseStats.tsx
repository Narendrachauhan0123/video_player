

interface StatBoxProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

const StatBox: React.FC<StatBoxProps> = ({ title, description, icon }) => {
  return (
    <div className="flex items-start gap-3">
      {icon && <div className="min-w-[38px] self-center mr-3">{icon}</div>}
      <div>
        <p className="font-bold">{title}</p>
        <p>{description}</p>
      </div>
    </div>
  );
};

interface IStatsProps{
  lectures:number,modules:number

}

const CourseStats = ({lectures,modules}:IStatsProps) => {


  return (
    <div className="w-[95%] mb-10 ml-6">
      <div className="flex grid-cols-4 gap-10 para  text-sm">
        {/* <StatBox
          title="12000"
          description="Total Students"
          icon={
            <svg width="38" height="35" viewBox="0 0 38 35" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 21L37 11L19 1L1 11L19 21ZM19 21L31.3182 14.1565C32.4035 16.8932 33 19.8769 33 22.9999C33 24.4025 32.8797 25.777 32.6488 27.1137C27.4286 27.6213 22.6981 29.8013 19 33.1111C15.3019 29.8013 10.5714 27.6213 5.35124 27.1137C5.12033 25.777 5 24.4024 5 22.9998C5 19.8768 5.59649 16.8931 6.68175 14.1565L19 21ZM11 32.9999V18L19 13.5556" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
        /> */}
        {/* <StatBox title="26 Hours" description="Total Course Content" icon={<svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 11V19L25 25M37 19C37 28.9411 28.9411 37 19 37C9.05887 37 1 28.9411 1 19C1 9.05887 9.05887 1 19 1C28.9411 1 37 9.05887 37 19Z" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        } /> */}
        <StatBox title={`${modules} Modules`} description="Total Modules" icon={<svg width="38" height="31" viewBox="0 0 38 31" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 3.50556V29.5056M19 3.50556C16.6642 1.95373 13.493 1 10 1C6.50702 1 3.33579 1.95373 1 3.50556V29.5056C3.33579 27.9537 6.50702 27 10 27C13.493 27 16.6642 27.9537 19 29.5056M19 3.50556C21.3358 1.95373 24.507 1 28 1C31.493 1 34.6642 1.95373 37 3.50556V29.5056C34.6642 27.9537 31.493 27 28 27C24.507 27 21.3358 27.9537 19 29.5056" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        } />
        <StatBox title={`${lectures} Lectures`} description="Total Lectures" icon={<svg width="38" height="26" viewBox="0 0 38 26" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 9L34.1056 4.44721C35.4354 3.78231 37 4.7493 37 6.23607V19.7639C37 21.2507 35.4354 22.2177 34.1056 21.5528L25 17M5 25H21C23.2091 25 25 23.2091 25 21V5C25 2.79086 23.2091 1 21 1H5C2.79086 1 1 2.79086 1 5V21C1 23.2091 2.79086 25 5 25Z" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        } />
      </div>
    </div>
  );
};

export default CourseStats;