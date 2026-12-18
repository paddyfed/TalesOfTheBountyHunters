import Link from "next/link";
import DisplayDate from "./DisplayDate";

const moviesToWatch = [
  {
    id: 1,
    title: "X-Men",
    week: "1",
    release: "2000-07-14",
    dateSeen: "2026-07-26",
    url: "2026-07-26_Marvel-Rewatch-for-Doomsday-X-Men",
  },
  {
    id: 2,
    title: "Spider-Man",
    week: "1",
    release: "2002-05-03",
    dateSeen: "2026-07-27",
    url: "2026-07-27_Marvel-Rewatch-for-Doomsday-Spider-Man",
  },
  {
    id: 3,
    title: "X2: X-Men United",
    week: "1",
    release: "2003-05-02",
    dateSeen: "2026-07-29",
    url: "2026-07-29_Marvel-Rewatch-for-Doomsday-X-2",
  },
  {
    id: 4,
    title: "Spider-Man 2",
    week: "1",
    release: "2004-06-30",
    dateSeen: "2026-08-01",
    url: "2026-08-01_Marvel-Rewatch-for-Doomsday-Spider-Man-2",
  },
  {
    id: 5,
    title: "X-Men: The Last Stand",
    week: "1",
    release: "2006-05-26",
    dateSeen: "2026-08-05",
    url: "2026-08-05_Marvel-Rewatch-for-Doomsday-X-men-last-stand",
  },
  {
    id: 6,
    title: "Spider-Man 3",
    week: "2",
    release: "2007-05-04",
    dateSeen: "2026-08-10",
    url: "2026-08-10_Marvel-Rewatch-for-Doomsday-Spider-Man-3",
  },
  {
    id: 7,
    title: "Iron Man",
    week: "2",
    release: "2008-05-02",
    dateSeen: "2026-08-12",
    url: "2026-08-12_Marvel-Rewatch-for-Doomsday-Ironman",
  },
  {
    id: 8,
    title: "The Incredible Hulk",
    week: "2",
    release: "2008-06-13",
    dateSeen: "2026-08-17",
    url: "2026-08-17_Marvel-Rewatch-for-Doomsday-Incredible-Hulk",
  },
  {
    id: 9,
    title: "X-Men Origins: Wolverine",
    week: "2",
    release: "2009-05-01",
    dateSeen: "2026-08-18",
    url: "2026-08-18_Marvel-Rewatch-for-Doomsday-X-men-origins-wolverine",
  },
  {
    id: 10,
    title: "Iron Man 2",
    week: "2",
    release: "2010-05-07",
    dateSeen: "2026-08-28",
    url: "2026-08-28_Marvel-Rewatch-for-Doomsday-Ironman-2",
  },
  {
    id: 11,
    title: "Thor",
    week: "3",
    release: "2011-05-06",
    dateSeen: "2026-09-02",
    url: "2026-09-02_Marvel-Rewatch-for-Doomsday-Thor",
  },
  {
    id: 12,
    title: "X-Men: First Class",
    week: "3",
    release: "2011-06-03",
    dateSeen: "2026-09-07",
    url: "2026-09-07_Marvel-Rewatch-for-Doomsday-X-men-first-class",
  },
  {
    id: 13,
    title: "Captain America: The First Avenger",
    week: "3",
    release: "2011-07-22",
    dateSeen: "2026-09-25",
    url: "2026-09-25_Marvel-Rewatch-for-Doomsday-Captain-America-first-avenger",
  },
  {
    id: 14,
    title: "The Avengers",
    week: "3",
    release: "2012-05-04",
    dateSeen: "2026-09-26",
    url: "2026-09-26_Marvel-Rewatch-for-Doomsday-Avengers-Assemble",
  },
  {
    id: 15,
    title: "The Amazing Spider-Man",
    week: "3",
    release: "2012-07-03",
    dateSeen: "2026-09-30",
    url: "2026-09-30_Marvel-Rewatch-for-Doomsday-The-Amazing-Spider-Man",
  },
  {
    id: 16,
    title: "Iron Man 3",
    week: "4",
    release: "2013-05-03",
    dateSeen: "2026-10-01",
    url: "2026-10-01_Marvel-Rewatch-for-Doomsday-Ironman-3",
  },
  {
    id: 17,
    title: "The Wolverine",
    week: "4",
    release: "2013-07-26",
    dateSeen: "2026-10-01",
    url: "2026-10-01_Marvel-Rewatch-for-Doomsday-X-men-the-Wolverine",
  },
  {
    id: 18,
    title: "Thor: The Dark World",
    week: "4",
    release: "2013-11-08",
    dateSeen: "2026-10-03",
    url: "2026-10-03_Marvel-Rewatch-for-Doomsday-Thor-the-dark-world",
  },
  {
    id: 20,
    title: "Captain America: The Winter Soldier",
    week: "4",
    release: "2014-04-04",
    dateSeen: "2026-10-05",
    url: "2026-10-05_Marvel-Rewatch-for-Doomsday-Captain-America-the-winter-soldier",
  },
  {
    id: 21,
    title: "The Amazing Spider-Man 2",
    week: "5",
    release: "2014-05-02",
    dateSeen: "2026-10-10",
    url: "2026-10-10_Marvel-Rewatch-for-Doomsday-The-Amazing-Spider-Man-2",
  },
  {
    id: 22,
    title: "X-Men: Days of Future Past",
    week: "5",
    release: "2014-05-23",
    dateSeen: "2026-10-10",
    url: "2026-10-10_Marvel-Rewatch-for-Doomsday-X-men-days-of-future-past",
  },
  {
    id: 23,
    title: "Guardians of the Galaxy",
    week: "5",
    release: "2014-08-01",
    dateSeen: "2026-10-12",
    url: "2026-10-12_Marvel-Rewatch-for-Doomsday-guardians-of-the-galaxy",
  },
  {
    id: 24,
    title: "Avengers: Age of Ultron",
    week: "5",
    release: "2015-05-01",
    dateSeen: "2026-10-13",
    url: "2026-10-13_Marvel-Rewatch-for-Doomsday-Avengers-age-of-ultron",
  },
  {
    id: 25,
    title: "Ant-Man",
    week: "5",
    release: "2015-07-17",
    dateSeen: "2026-10-14",
    url: "2026-10-14_Marvel-Rewatch-for-Doomsday-ant-man",
  },
  {
    id: 19,
    title: "Deadpool",
    week: "4",
    release: "2016-02-12",
    dateSeen: "2026-10-15",
    url: "2026-10-15_Marvel-Rewatch-for-Doomsday-Deadpool",
  },

  {
    id: 26,
    title: "Captain America: Civil War",
    week: "6",
    release: "2016-05-06",
    dateSeen: "2026-10-16",
    url: "2026-10-16_Marvel-Rewatch-for-Doomsday-Captain-America-civil-war",
  },
  {
    id: 27,
    title: "X-Men: Apocalypse",
    week: "6",
    release: "2016-05-27",
    dateSeen: "2026-10-18",
    url: "2026-10-18_Marvel-Rewatch-for-Doomsday-X-men-apocalypse",
  },
  {
    id: 28,
    title: "Doctor Strange",
    week: "6",
    release: "2016-11-04",
    dateSeen: "2026-10-19",
    url: "2026-10-19_Marvel-Rewatch-for-Doomsday-doctor-strange",
  },
  {
    id: 29,
    title: "Logan",
    week: "6",
    release: "2017-05-03",
    dateSeen: "2026-10-20",
    url: "2026-10-20_Marvel-Rewatch-for-Doomsday-Logan",
  },
  {
    id: 30,
    title: "Guardians of the Galaxy Vol. 2",
    week: "6",
    release: "2017-05-05",
    dateSeen: "2026-10-21",
    url: "2026-10-21_Marvel-Rewatch-for-Doomsday-guardians-of-the-galaxy-vol-2",
  },
  {
    id: 31,
    title: "Spider-Man: Homecoming",
    week: "7",
    release: "2017-07-07",
    dateSeen: "2026-10-24",
    url: "2026-10-24_Marvel-Rewatch-for-Doomsday-spider-man-homecoming",
  },
  {
    id: 32,
    title: "Thor: Ragnarok",
    week: "7",
    release: "2017-11-03",
    dateSeen: "2026-10-24",
    url: "2026-10-24_Marvel-Rewatch-for-Doomsday-Thor-ragnarok",
  },
  {
    id: 33,
    title: "Black Panther",
    week: "7",
    release: "2018-02-16",
    dateSeen: "2026-10-26",
    url: "2026-10-26_Marvel-Rewatch-for-Doomsday-black-panther",
  },
  {
    id: 34,
    title: "Avengers: Infinity War",
    week: "7",
    release: "2018-04-27",
    dateSeen: "2026-10-27",
    url: "2026-10-27_Marvel-Rewatch-for-Doomsday-Avengers-infinity-war",
  },
  {
    id: 35,
    title: "Deadpool 2",
    week: "7",
    release: "2018-05-18",
    dateSeen: "2026-10-27",
    url: "2026-10-27_Marvel-Rewatch-for-Doomsday-Deadpool-2",
  },
  {
    id: 36,
    title: "Ant-Man and the Wasp",
    week: "8",
    release: "2018-07-06",
    dateSeen: "2026-10-28",
    url: "2026-10-28_Marvel-Rewatch-for-Doomsday-ant-man-and-the-wasp",
  },
  {
    id: 37,
    title: "Captain Marvel",
    week: "8",
    release: "2019-03-08",
    dateSeen: "2026-10-28",
    url: "2026-10-28_Marvel-Rewatch-for-Doomsday-captain-marvel",
  },
  {
    id: 38,
    title: "Avengers: Endgame",
    week: "8",
    release: "2019-04-26",
    dateSeen: "2026-10-31",
    url: "2026-10-31_Marvel-Rewatch-for-Doomsday-Avengers-endgame",
  },
  {
    id: 39,
    title: "X-Men: Dark Phoenix",
    week: "8",
    release: "2019-06-07",
    dateSeen: "2026-11-05",
    url: "2026-11-05_Marvel-Rewatch-for-Doomsday-01-X-men-dark-phoenix",
  },
  {
    id: 40,
    title: "Spider-Man: Far From Home",
    week: "8",
    release: "2019-07-02",
    dateSeen: "2026-11-05",
    url: "2026-11-05_Marvel-Rewatch-for-Doomsday-02-spider-man-far-from-home",
  },
  {
    id: 41,
    title: "WandaVision (1-3)",
    week: "9",
    release: "2021-01-15",
    dateSeen: "2026-11-11",
    url: "2026-11-11_Marvel-Rewatch-for-Doomsday-wandavision",
  },
  {
    id: 42,
    title: "WandaVision (4-6)",
    week: "9",
    release: "2021-01-15",
    dateSeen: "2026-11-11",
    url: "2026-11-11_Marvel-Rewatch-for-Doomsday-wandavision",
  },
  {
    id: 43,
    title: "WandaVision (7-9)",
    week: "9",
    release: "2021-01-15",
    dateSeen: "2026-11-11",
    url: "2026-11-11_Marvel-Rewatch-for-Doomsday-wandavision",
  },
  {
    id: 44,
    title: "The Falcon and the Winter Soldier (1-3)",
    week: "9",
    release: "2021-03-19",
    dateSeen: "2026-11-17",
    url: "2026-11-17_Marvel-Rewatch-for-Doomsday-falcon-and-the-winter-soldier",
  },
  {
    id: 45,
    title: "The Falcon and the Winter Soldier (4-6)",
    week: "9",
    release: "2021-03-19",
    dateSeen: "2026-11-17",
    url: "2026-11-17_Marvel-Rewatch-for-Doomsday-falcon-and-the-winter-soldier",
  },
  {
    id: 46,
    title: "Loki (Season 1) (1-3)",
    week: "10",
    release: "2021-06-09",
    dateSeen: "2026-11-19",
    url: "2026-11-19_Marvel-Rewatch-for-Doomsday-Loki-season-1",
  },
  {
    id: 47,
    title: "Loki (Season 1) (4-6)",
    week: "10",
    release: "2021-06-09",
    dateSeen: "2026-11-19",
    url: "2026-11-19_Marvel-Rewatch-for-Doomsday-Loki-season-1",
  },
  {
    id: 48,
    title: "Black Widow",
    week: "10",
    release: "2021-07-09",
    dateSeen: "2026-11-20",
    url: "2026-11-20_Marvel-Rewatch-for-Doomsday-Black-Widow",
  },
  {
    id: 49,
    title: "Shang-Chi and the Legend of the Ten Rings",
    week: "10",
    release: "2021-10-03",
    dateSeen: "2026-11-21",
    url: "2026-11-21_Marvel-Rewatch-for-Doomsday-shang-chi-and-the-legend-of-the-ten-rings",
  },
  {
    id: 50,
    title: "Eternals",
    week: "10",
    release: "2021-11-05",
    dateSeen: "2026-11-24",
    url: "2026-11-24_Marvel-Rewatch-for-Doomsday-eternals",
  },
  { id: 51, title: "Hawkeye (1-3)", week: "11", release: "2021-11-24" },
  { id: 52, title: "Hawkeye (4-6)", week: "11", release: "2021-11-24" },
  {
    id: 53,
    title: "Spider-Man: No Way Home",
    week: "11",
    release: "2021-12-17",
    dateSeen: "2026-11-30",
    url: "2026-11-30_Marvel-Rewatch-for-Doomsday-spider-man-no-way-home",
  },
  { id: 54, title: "Moon Knight (1-3)", week: "11", release: "2022-03-30" },
  { id: 55, title: "Moon Knight (4-6)", week: "11", release: "2022-03-30" },
  {
    id: 56,
    title: "Doctor Strange in the Multiverse of Madness",
    week: "12",
    release: "2022-05-06",
    dateSeen: "2026-12-01",
    url: "2026-12-01_Marvel-Rewatch-for-Doomsday-doctor-strange-multiverse-of-madness",
  },
  {
    id: 57,
    title: "Ms. Marvel (1-3)",
    week: "12",
    release: "2022-06-08",
    dateSeen: "2026-12-03",
    url: "2026-12-03_Marvel-Rewatch-for-Doomsday-ms-marvel",
  },
  {
    id: 58,
    title: "Ms. Marvel (4-6)",
    week: "12",
    release: "2022-06-08",
    dateSeen: "2026-12-03",
    url: "2026-12-03_Marvel-Rewatch-for-Doomsday-ms-marvel",
  },
  {
    id: 59,
    title: "Thor: Love and Thunder",
    week: "12",
    release: "2022-07-08",
    dateSeen: "2026-12-08",
    url: "2026-12-08_Marvel-Rewatch-for-Doomsday-01-Thor-Love-and-thunder",
  },
  {
    id: 60,
    title: "She-Hulk: Attorney at Law (1-3)",
    week: "12",
    release: "2022-08-18",
  },
  {
    id: 61,
    title: "She-Hulk: Attorney at Law (4-6)",
    week: "13",
    release: "2022-08-18",
  },
  {
    id: 62,
    title: "She-Hulk: Attorney at Law (7-9)",
    week: "13",
    release: "2022-08-18",
  },
  {
    id: 63,
    title: "Black Panther: Wakanda Forever",
    week: "13",
    release: "2022-11-11",
    dateSeen: "2026-12-08",
    url: "2026-12-08_Marvel-Rewatch-for-Doomsday-02-black-panther-wakanda-forever",
  },
  {
    id: 64,
    title: "Guardians of the Galaxy: Holiday Special",
    week: "13",
    release: "2022-11-25",
  },
  {
    id: 65,
    title: "Ant-Man and the Wasp: Quantumania",
    week: "13",
    release: "2023-02-17",
    dateSeen: "2026-12-08",
    url: "2026-12-01_Marvel-Rewatch-for-Doomsday-doctor-strange-multiverse-of-madness",
  },
  {
    id: 66,
    title: "Guardians of the Galaxy Vol. 3",
    week: "14",
    release: "2023-05-05",
    dateSeen: "2026-12-17",
    url: "2026-12-17_Marvel-Rewatch-for-Doomsday-guardians-of-the-galaxy-vol-3",
  },
  { id: 67, title: "Secret Invasion (1-3)", week: "14", release: "2023-06-21" },
  { id: 68, title: "Secret Invasion (4-6)", week: "14", release: "2023-06-21" },
  { id: 69, title: "Loki (Season 2) (1-3)", week: "14", release: "2023-10-05" },
  { id: 70, title: "Loki (Season 2) (4-6)", week: "14", release: "2023-10-05" },
  { id: 71, title: "The Marvels", week: "15", release: "2023-11-10" },
  { id: 72, title: "Echo (1-3)", week: "15", release: "2024-01-09" },
  { id: 73, title: "Echo (4-5)", week: "15", release: "2024-01-09" },
  { id: 74, title: "Deadpool & Wolverine", week: "15", release: "2024-07-26" },
  {
    id: 75,
    title: "Agatha All Along (1-3)",
    week: "15",
    release: "2024-09-18",
  },
  {
    id: 76,
    title: "Agatha All Along (4-6)",
    week: "16",
    release: "2024-09-18",
  },
  {
    id: 77,
    title: "Agatha All Along (7-9)",
    week: "16",
    release: "2024-09-18",
  },
  {
    id: 78,
    title: "Captain America: Brave New World",
    week: "16",
    release: "2025-02-14",
  },
  {
    id: 79,
    title: "Daredevil: Born Again (Season 1) (1-3)",
    week: "16",
    release: "2025-03-04",
  },
  {
    id: 80,
    title: "Daredevil: Born Again (Season 1) (4-6)",
    week: "16",
    release: "2025-03-04",
  },
  {
    id: 81,
    title: "Daredevil: Born Again (Season 1) (7-9)",
    week: "17",
    release: "2025-03-04",
  },
  { id: 82, title: "Thunderbolts*", week: "17", release: "2025-05-02" },
  { id: 83, title: "Ironheart (1-3)", week: "17", release: "2025-06-24" },
  { id: 84, title: "Ironheart (4-6)", week: "17", release: "2025-06-24" },
  {
    id: 85,
    title: "The Fantastic Four: First Steps",
    week: "17",
    release: "2025-07-25",
  },
  { id: 86, title: "Wonder Man (1-3)", week: "18", release: "2026-01-27" },
  { id: 87, title: "Wonder Man (4-6)", week: "18", release: "2026-01-27" },
  { id: 88, title: "Wonder Man (7-8)", week: "18", release: "2026-01-27" },
  {
    id: 89,
    title: "Daredevil: Born Again (Season 2) (1-3)",
    week: "18",
    release: "2026-03-24",
  },
  {
    id: 90,
    title: "Daredevil: Born Again (Season 2) (4-6)",
    week: "18",
    release: "2026-03-24",
  },
  {
    id: 91,
    title: "Daredevil: Born Again (Season 2) (7-8)",
    week: "19",
    release: "2026-03-24",
  },
  {
    id: 92,
    title: "The Punisher: One Last Kill",
    week: "19",
    release: "2026-05-12",
  },
  {
    id: 93,
    title: "Spider-Man: Brand New Day",
    week: "19",
    release: "2026-07-31",
  },
  { id: 94, title: "VisionQuest (1-3)", week: "19", release: "2026-10-14" },
  { id: 95, title: "VisionQuest (4-6)", week: "19", release: "2026-10-14" },
  { id: 96, title: "VisionQuest (7-8)", week: "20", release: "2026-10-14" },
  {
    id: 97,
    title: "Avengers: Doomsday",
    week: "20",
    release: "2026-12-18",
  },
];

function SortMoviesByReleaseYear(movies) {
  return movies.sort((a, b) => {
    if (a.release > b.release) return 1;
    if (a.release < b.release) return -1;
    if (a.title > b.title) return 1;
    if (a.title < b.title) return -1;
  });
}

function LinkTitle({ title, url }) {
  if (url) return <Link href={`/posts/${url}`}>{title}</Link>;
  return title;
}

export default function DoomsdayTrackerComponent() {
  const movies = SortMoviesByReleaseYear(moviesToWatch);
  const result = movies.map((x) => {
    return (
      <tr key={x.id}>
        <td>{x.week}</td>
        <td>
          <LinkTitle title={x.title} url={x.url} />
        </td>
        <td>
          <DisplayDate dateString={x.release ? x.release : null} />
        </td>
        <td>
          <DisplayDate dateString={x.dateSeen ? x.dateSeen : null} />
        </td>
      </tr>
    );
  });
  return (
    <>
      <h1>Doomsday Tracker</h1>
      <table>
        <thead>
          <tr>
            <th>Week</th>
            <th>Movie/Show</th>
            <th>Release Date</th>
            <th>Date Seen</th>
          </tr>
        </thead>
        <tbody>{result}</tbody>
      </table>
    </>
  );
}
