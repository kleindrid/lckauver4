import {
  AlarmItem,
  BlackScreenSubtitleBeat,
  CalendarEvent,
  CallLogItem,
  CallScriptLine,
  ChapterInfo,
  CharacterAccount,
  CharacterDossier,
  DirectMessageItem,
  DirectMessageThread,
  IgPost,
  IgStoryItem,
  JournalEntry,
  JournalScriptedIntro,
  MailItem,
  MailScriptedCompose,
  NarrationMemoItem,
  NewsArticle,
  NoteItem,
  PhotoItem,
  ScriptedChatStep,
  SocialPost,
  VoiceRecordingItem,
  WeatherCity,
  WhatsAppChat,
  WhatsAppMessage,
} from '../types/phone';
import jihoonDinnerImg from '../assets/images/jihoon_suhwan_dinner_1795549583832.jpg';
import { resolveAssetUrl } from '../utils/assets';
import {
  loadChatsForChapter,
  loadComposeMailById,
  loadDossiersForState,
  loadEmailById,
  loadInitialMails,
  loadJournalAddendumById,
  loadJournalByChapterList,
  loadJournalEntryById,
  loadJournalScriptedIntro,
  loadNarrationMemo,
  loadNewsArticles,
  loadNotesForChapter,
  loadProfileAvatars,
  loadProfileIgPosts,
  loadProfileXPosts,
  loadRecordingScript,
} from './contentLoader';

const PROFILE_AVATARS = loadProfileAvatars();

// Uploaded social media icons (WhatsApp, X, Instagram only — never used on Case Files)
const RAW_SOCIAL_MEDIA_AVATARS: Record<string, string> = {
  ...PROFILE_AVATARS,
  dohyeon: '/assets/aistudio/Dohyeon_54ba48bc.png',
  wangho: '/assets/aistudio/Wangho_16f58163_16f58163.png',
  hyunjun: '/assets/aistudio/Hyunjun_bbecb531.png',
  jihoon: '/assets/aistudio/Jihoon_6aef5e78.png',
  kyu: '/assets/aistudio/Hyukkyu_8961c897.png',
  hyukkyu: '/assets/aistudio/Hyukkyu_8961c897.png',
  minhyung: '/assets/aistudio/minhyung_faeccdee.png',
  minseok: '/assets/aistudio/minseok_6f53edbb.png',
  moon: '/assets/aistudio/Moon_16f68cdc.jpg',
  chaewon: '/assets/aistudio/BAEKCHAEWON_c6256561.jpg',
  seoyun: '/assets/aistudio/HANSEOYUN_cebf9276.jpg',
  soyeon: '/assets/aistudio/KANGSOYEON_dbe80e14.jpg',
  yuna: '/assets/aistudio/PARKMINA_f4f1bf14.jpg',
  mina: '/assets/aistudio/SONGMINA_4283b085.jpg',
  wooje: '/assets/aistudio/Wooje_82a7c0c1.jpeg',
  geumjae: '/assets/aistudio/geumjae_dd9cc008.jpg',
  jaehyuk: '/assets/aistudio/jaehyuk_547fff0f.jpg',
  jaehyuck: '/assets/aistudio/jaehyuk_547fff0f.jpg',
  kiin: '/assets/aistudio/kiin_ab2cd0d8.jpg',
  kwanghee: '/assets/aistudio/kwanghee_efd3e62e.jpg',
  mingyu: '/assets/aistudio/mingyu_8a294312.jpg',
  sanghyeok: '/assets/aistudio/sanghyeok_d6878c10.jpg',
  siwoo: '/assets/aistudio/siwoo_cb90276a.jpg',
  suhwan: '/assets/aistudio/suhwan_4520cf29.jpg',
  eunji: '/assets/aistudio/eunji_3e4b949a.jpg',
  jinseong: '/assets/aistudio/image_6662ae42.png',
  twinskulls: '/assets/aistudio/image_27a05910.png',
};

const SOCIAL_MEDIA_AVATARS: Record<string, string> = Object.fromEntries(
  Object.entries(RAW_SOCIAL_MEDIA_AVATARS).map(([k, v]) => [k, resolveAssetUrl(v) || v])
);

export const CHAPTERS: ChapterInfo[] = [
  {
    id: 1,
    code: 'Chapter 01',
    title: 'Undercover at the Dorm',
    subtitle: 'Thursday, October 22 · Unlocked',
    summary:
      'Detective Lee Sanghyeok goes undercover as a quiet university student in Dorm 304 to observe the residents after the AllStar band garage murders and the vault breach.',
    unlocked: true,
  },
  {
    id: 2,
    code: 'Chapter 02',
    title: 'Day 02 — Morning After',
    subtitle: 'Friday, October 23 · Unlocked',
    summary:
      'Day 2 begins in Dorm 304. Hyunjun texts anxiously about a routine trip to the grocery market while precinct files tie the stolen costume to Dohyeon’s circle.',
    unlocked: true,
  },
  {
    id: 3,
    code: 'Chapter 03',
    title: 'Day 03 — After the Party',
    subtitle: 'Saturday, October 24 · Unlocked',
    summary:
      'Morning breaks after Dohyeon’s party to devastating news: a young resident has been found dead in the woods nearby. Everyone at the party faces precinct questioning.',
    unlocked: true,
  },
  {
    id: 4,
    code: 'Chapter 04',
    title: 'Day 04 — Silence at the Station',
    subtitle: 'Sunday, October 25 · Unlocked',
    summary:
      'Pre-dawn tragedy strikes the precinct as the Chief Lieutenant and his wife are murdered at home and every electronic device—including the party footage—is destroyed.',
    unlocked: true,
  },
  {
    id: 5,
    code: 'Chapter 05',
    title: 'Day 05 — A Voice in the Dark',
    subtitle: 'Sunday, October 25 · Afternoon · Unlocked',
    summary:
      'Inside Dorm 304, Sanghyeok weighs the unknown number’s offer to meet at a safe spot while Inspector Kang reveals who his trusted protégé really is.',
    unlocked: true,
  },
  {
    id: 6,
    code: 'Chapter 06',
    title: 'Day 06 — Precinct Breach',
    subtitle: 'Monday, October 26 · Morning · Unlocked',
    summary:
      'Morning breaks to an urgent precinct call from Inspector Kang as Dohyeon storms the station using his father’s badge, followed by alarming news from Hyunjun.',
    unlocked: true,
  },
  {
    id: 7,
    code: 'Chapter 07',
    title: 'Day 07 — The Survivor’s Voice',
    subtitle: 'Tuesday, October 27 · Morning · Unlocked',
    summary:
      'During morning class at 10:00 AM, Inspector Kang sends an urgent email asking if Sanghyeok can listen privately—followed by a harrowing audio statement from Ryu Minseok.',
    unlocked: true,
  },
  {
    id: 8,
    code: 'Chapter 08',
    title: 'Day 08 — Caught on Tape',
    subtitle: 'Wednesday, October 28 · Morning · Unlocked',
    summary:
      'After reviewing overnight CCTV footage at the precinct until sunrise, Sanghyeok logs every timeline gap in his journal before morning messages and breaking campus news shatter the day.',
    unlocked: true,
  },
  {
    id: 9,
    code: 'Chapter 09',
    title: 'Day 09 — Dormitory Watch',
    subtitle: 'Thursday, October 29 · Morning · Unlocked',
    summary:
      "Inspector Kang replies with what forensics actually recovered from Lee Minhyung's body—while police guards begin patrolling the campus dormitories outside Dorm 304.",
    unlocked: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = loadNewsArticles();

const EXTRA_CHAT_AVATARS: Record<string, string> = {
  police: PROFILE_AVATARS.chief_lieutenant,
  tenente: PROFILE_AVATARS.chief_lieutenant,
  dorm304: PROFILE_AVATARS.dorm_304,
  republica: PROFILE_AVATARS.dorm_304,
};

export function getChatsForChapter(chapterId: number): WhatsAppChat[] {
  return loadChatsForChapter(chapterId, SOCIAL_MEDIA_AVATARS, EXTRA_CHAT_AVATARS);
}

export function getTriggeredChatForChapter(
  chapterId: number,
  chatId: string,
  triggerName: string
): WhatsAppChat | undefined {
  return loadChatsForChapter(
    chapterId,
    SOCIAL_MEDIA_AVATARS,
    EXTRA_CHAT_AVATARS,
    triggerName
  ).find((c) => c.id === chatId);
}

export const INITIAL_WHATSAPP_CHATS: WhatsAppChat[] = getChatsForChapter(1);

export function getNotesForChapter(
  chapterId: number,
  deadCharacterIds: string[] = [],
  activeTriggers: string[] = []
): NoteItem[] {
  return loadNotesForChapter(chapterId, deadCharacterIds, activeTriggers);
}

export function getDossiersForState(
  chapterId: number,
  deadCharacterIds: string[] = [],
  activeTriggers: string[] = [],
  missingCharacterIds: string[] = []
): CharacterDossier[] {
  return loadDossiersForState(
    chapterId,
    PROFILE_AVATARS,
    deadCharacterIds,
    activeTriggers,
    missingCharacterIds
  );
}

export const INITIAL_NOTES: NoteItem[] = getNotesForChapter(1);

export const LIVING_ROOM_RECORDING_SCRIPT: VoiceRecordingItem =
  loadRecordingScript('chapter3_living_room') ?? {
    id: 'chapter3_living_room',
    title: 'Dorm 304 — Living Room',
    date: 'Oct 24 · 20:52',
    durationSeconds: 45,
    lines: [
      {
        id: 'lr-1',
        speaker: 'Hyunjun',
        atSeconds: 1,
        text: 'I’ve already told my mom. I’m dropping out of college and getting out of here.',
      },
      {
        id: 'lr-2',
        speaker: 'Moon',
        atSeconds: 5,
        text: "But... you won't be able to leave town while you're under investigation.",
      },
      {
        id: 'lr-3',
        speaker: 'Hyunjun',
        atSeconds: 9,
        text: "I'm going to talk to them at the police station. I have nothing to do with this... (saddened) And I have nothing to do with these deaths. They can't force me to stay here.",
      },
      {
        id: 'lr-4',
        speaker: 'Moon',
        atSeconds: 15,
        text: 'You said you were afraid of (...), but to me, he seems so normal...',
      },
      {
        id: 'lr-5',
        speaker: 'Hyunjun',
        atSeconds: 19,
        text: 'Has it ever crossed your mind that it could be him?',
      },
      {
        id: 'lr-6',
        speaker: 'Moon',
        atSeconds: 23,
        text: "I don't think he would do something like that.",
      },
      {
        id: 'lr-7',
        speaker: 'Hyunjun',
        atSeconds: 27,
        text: 'Before we went to the party, he stalked (...) all the way down the street.',
      },
      {
        id: 'lr-8',
        speaker: 'Moon',
        atSeconds: 31,
        text: "But he wouldn't kill someone over that, right?",
      },
      {
        id: 'lr-9',
        speaker: 'Hyunjun',
        atSeconds: 35,
        text: "Huh? What's going on? Why are you defending him?",
      },
      {
        id: 'lr-10',
        speaker: 'Moon',
        atSeconds: 39,
        text: "I'm not...",
      },
      {
        id: 'lr-11',
        speaker: 'Hyunjun',
        atSeconds: 42,
        text: "I'm going to sleep...",
      },
    ],
  };

export const CH5_BISTRO_RECORDING_SCRIPT: VoiceRecordingItem =
  loadRecordingScript('chapter5_bistro') ?? {
    id: 'chapter5_bistro',
    title: 'Riverside Bistro — Corner Booth',
    date: 'Oct 25 · 21:15',
    durationSeconds: 80,
    lines: [
      {
        id: 'bistro-1',
        speaker: 'Han Wangho',
        atSeconds: 1,
        text: "Sit with your back to the partition and keep the phone flat under your sleeve. Don't look toward the entrance—if anyone from the precinct spots us together, both our covers are blown.",
      },
      {
        id: 'bistro-2',
        speaker: 'Lee Sanghyeok',
        atSeconds: 6,
        text: "I read Inspector Kang's encrypted briefing. He vouched for you, Han Wangho—the kid who survived the 2008 home invasion. Why operate completely off-grid instead of working inside the station?",
      },
      {
        id: 'bistro-3',
        speaker: 'Han Wangho',
        atSeconds: 12,
        text: "Because Gyeong-gwan PD isn't just leaking—someone inside is actively steering this case. In 2008, my parents were killed and my baby brother vanished without a trace. Half the witness logs from that night mysteriously disappeared from precinct archives.",
      },
      {
        id: 'bistro-4',
        speaker: 'Lee Sanghyeok',
        atSeconds: 19,
        text: "Look at what happened before dawn. Dohyeon handed over Minhyung's camera—left behind inside the house—plus other recordings and a possible passcode for Minhyung's locked phone found at the scene. Hours later, the Lieutenant and his wife were murdered at home with the locked phone and every drive smashed before anyone could access them.",
      },
      {
        id: 'bistro-5',
        speaker: 'Han Wangho',
        atSeconds: 26,
        text: "Whoever struck his house knew the exact hour he planned to inspect those drives and try unlocking that phone. Even the 2008 rabbit costume wasn't broken out of the evidence vault—an internal officer badge cleared that vault door at 01:12 AM the night AllStar died.",
      },
      {
        id: 'bistro-6',
        speaker: 'Lee Sanghyeok',
        atSeconds: 33,
        text: "An inside badge... Then the person feeding targets to the killer knows our movements in real time. Inside Dorm 304, Hyunjun told me Son Siwoo was tailing Minhyung around Dohyeon's party all night, yet Moon kept defending Siwoo behind closed doors.",
      },
      {
        id: 'bistro-7',
        speaker: 'Han Wangho',
        atSeconds: 40,
        text: "Siwoo's roommate Mingyu is close to that same circle, and Siwoo has been tangled up with Ryu Minseok, Jihoon, and Kyu for months. Think about the link between AllStar and Dohyeon's villa guest list—both trace right back to the families involved in 2008.",
      },
      {
        id: 'bistro-8',
        speaker: 'Lee Sanghyeok',
        atSeconds: 47,
        text: "No one ever got past the lock screen on Minhyung's phone before it was destroyed, and the camera only had what he filmed inside the house. Do you actually have a lead on who's behind this?",
      },
      {
        id: 'bistro-9',
        speaker: 'Han Wangho',
        atSeconds: 53,
        text: "I've lived in Gyeong-gwan my entire life. I know almost every family in this town, and I can vouch for whose bloodlines and ties are genuine and who suddenly showed up with no family links anywhere, or is actively hiding where they came from.",
      },
      {
        id: 'bistro-10',
        speaker: 'Han Wangho',
        atSeconds: 60,
        text: "Also, you should go after Kim Hyukkyu. He lost his mother and older sister in 2008, and he's never stopped digging into the case. If you press him, he won't hesitate to give you everything he knows.",
      },
      {
        id: 'bistro-11',
        speaker: 'Lee Sanghyeok',
        atSeconds: 66,
        text: "I can't just knock on his door and interrogate him. I can't break my cover like that.",
      },
      {
        id: 'bistro-12',
        speaker: 'Unknown Voice',
        atSeconds: 73,
        text: "Wangho hyung?! Wait—why didn't you tell me you were here?!",
      },
      {
        id: 'bistro-13',
        speaker: 'Han Wangho',
        atSeconds: 77,
        text: "(sharp whisper) Keep your voice down—stop the recording right now!",
      },
    ],
  };

export const LOADED_GALLERY_PHOTOS: PhotoItem[] = [];

export const INITIAL_PHOTOS: PhotoItem[] = [];

export const INITIAL_MAILS: MailItem[] = loadInitialMails();

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'c1',
    day: 22,
    title: 'Dorm 304 Check-In (Cover)',
    time: '13:00',
    location: 'Seongnam-ro 304',
    color: '#3b82f6',
  },
  {
    id: 'c2',
    day: 22,
    title: 'Dorm Gate Locks',
    time: '22:00',
    location: 'Dorm 304 · Main Gate',
    color: '#ef4444',
  },
  {
    id: 'c3',
    day: 23,
    title: 'Observe morning dorm routines',
    time: '06:30',
    location: 'Dorm 304 Common Kitchen',
    color: '#10b981',
  },
];

const FALLBACK_JOURNAL_BY_CHAPTER: { chapter: number; entry: JournalEntry }[] = [
  {
    chapter: 7,
    entry: {
      id: 'j7',
      title: "Day 07 — The Survivor's Voice",
      body: "At 10:00 AM during class, Inspector Kang emailed asking if I was in class, then sent over Ryu Minseok's recorded precinct testimony. Minseok returned alive on foot early this morning after wandering lost in the woods since Sunday night. According to his statement, a violent fight erupted Sunday evening when Kyu came home and found Kwanghee with Jaehyuk—both Kyu and Jaehyuk fought with Kwanghee, Kyu kicked him out, Jihoon followed Jaehyuk outside, and Kyu never slept at home. Around 10 p.m., the masked Rabbit abducted Minseok from the house and dragged him to an abandoned building on the outskirts of town. Kwanghee showed up looking for him (likely lured by the killer), only for the Rabbit—speaking with a raspy, possibly voice-changed voice—to taunt him about burn scars caused by Kwanghee's family and call him just like his father. Minseok freed one wrist, knocked the revolver loose, and threw it to Kwanghee, but Kwanghee yelled for him to run instead of shooting right away. As Minseok fled, six shots echoed behind him and only the Rabbit silhouette remained standing. At the end of the tape, an investigative agent questioned Minseok suspiciously—pressing him on whether Kwanghee is truly dead and demanding the house's address, which Minseok only knew lies at the very edge of town past the road to the next city—before the recording cut off abruptly.",
      date: 'Tuesday, Oct 27',
      mood: 'Shaken',
    },
  },
  {
    chapter: 6,
    entry: {
      id: 'j6',
      title: 'Day 06 — Precinct Breach',
      body: "Inspector Kang called from the station at 08:15 while Park Dohyeon was losing control in his office. Dohyeon has been using his father's police badge and credentials to probe local patrol routes on his own, and claimed another victim died last night before a woman interrupted demanding a restraining order against Han Wangho—right before the call dropped. Hyunjun also warned me that Moon has been skipping university classes while police travel restrictions keep everyone inside Gyeong-gwan.",
      date: 'Monday, Oct 26',
      mood: 'Guarded',
    },
  },
  {
    chapter: 5,
    entry: {
      id: 'j5',
      title: 'Day 05 — Weighing the Offer',
      body: "The Chief Lieutenant is gone and every local channel at the station has gone dark. Whoever messaged me from that blocked number already knows Inspector Kang Minhyeok by name. I'm thinking about accepting this unknown number's proposal—only if we meet somewhere public and safe. If they truly answer to the inspector, they might be my only real ally left in Gyeong-gwan.",
      date: 'Sunday, Oct 25',
      mood: 'Cautious',
    },
  },
  {
    chapter: 4,
    entry: {
      id: 'j4',
      title: 'Day 04 — Blackout at Dawn',
      body: 'The Chief Lieutenant and his wife were assassinated in their home before dawn, and every electronic device—including Minhyung’s still-locked phone recovered at the crime scene and the camera he left inside the house that Dohyeon handed over alongside other recordings and a possible passcode—was smashed to pieces before anyone ever had access to the videos on his phone. My precinct lifeline is gone. Hyunjun is ready to flee Dorm 304, but his testimony leaves clear leads: Siwoo followed Minhyung all night at the party, and classmate Ryu Minseok was always seen with him.',
      date: 'Sunday, Oct 25',
      mood: 'Urgent',
    },
  },
  {
    chapter: 3,
    entry: {
      id: 'j3',
      title: 'Day 03 — Behind Locked Doors',
      body: 'Police patrols are sweeping Gyeong-gwan after another attack. Moon is openly watching every move I make in the hallway, and Hyunjun keeps his duffel bag packed by the door. Holding my cover steady until Chief Lieutenant clears the next step.',
      date: 'Saturday, Oct 24',
      mood: 'Tense',
    },
  },
  {
    chapter: 2,
    entry: {
      id: 'j2',
      title: 'Day 02 — Morning Market Run',
      body: 'Walked down Main Street to Downtown Gyeong-gwan after last night’s vehicle arson. Hyunjun asked me to keep the dorm gate bolted from the inside and stick to the main road. Precinct archive files and Dohyeon’s connections point closer to how the 2008 rabbit disguise vanished.',
      date: 'Friday, Oct 23',
      mood: 'Alert',
    },
  },
  {
    chapter: 1,
    entry: {
      id: 'j1',
      title: 'Day 01 — 04:00 AM Check',
      body: 'Settled into Dorm 304 alongside Hyunjun, Moon, and Lee Minhyung. The whole city is shaken by Kim K.’s report on the AllStar murders and the missing 2008 rabbit costume. Moon is already watching me too closely, and Hyunjun looks ready to bolt.',
      date: 'Thursday, Oct 22',
      mood: 'Focused',
    },
  },
];

const LOADED_JOURNAL_BY_CHAPTER = loadJournalByChapterList();
const JOURNAL_BY_CHAPTER: { chapter: number; entry: JournalEntry }[] =
  LOADED_JOURNAL_BY_CHAPTER.length > 0
    ? LOADED_JOURNAL_BY_CHAPTER.filter((item) => item.chapter <= 7)
    : FALLBACK_JOURNAL_BY_CHAPTER;

export function getJournalForChapter(chapterId: number): JournalEntry[] {
  const baseEntries = JOURNAL_BY_CHAPTER.filter(
    (item) => item.chapter <= chapterId
  ).map((item) => {
    if (item.chapter === 7 && chapterId >= 8) {
      return {
        ...item.entry,
        body: [
          item.entry.body,
          CH7_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM,
          CH7_JOURNAL_AFTER_KANG_REPORT_ADDENDUM,
          CH7_JOURNAL_AFTER_WANGHO_URGENT_ADDENDUM,
          CH7_JOURNAL_AFTER_HOSPITAL_ADDENDUM,
          CH7_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
          CH7_JOURNAL_AFTER_KANG_NIGHT_ADDENDUM,
        ].join('\n\n'),
      };
    }
    if (item.chapter === 6 && chapterId >= 7) {
      return {
        ...item.entry,
        body: [
          item.entry.body,
          CH6_JOURNAL_AFTER_WANGHO_ADDENDUM,
          CH6_JOURNAL_AFTER_SAFARI_ADDENDUM,
          CH6_JOURNAL_AFTER_KANG_HYUNJUN_ADDENDUM,
          CH6_JOURNAL_AFTER_KYU_ADDENDUM,
          CH6_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
        ].join('\n\n'),
      };
    }
    return item.entry;
  });

  if (chapterId >= 9) {
    const fullCh8Body = [
      `${CH8_JOURNAL_SCRIPT.prefilledText}${CH8_JOURNAL_SCRIPT.typedText}`.trim(),
      CH8_JOURNAL_AFTER_MINSEOK_ADDENDUM,
      CH8_JOURNAL_AFTER_TWINSKULLS_ADDENDUM,
      CH8_JOURNAL_AFTER_MOON_ADDENDUM,
      CH8_JOURNAL_AFTER_KANG_KEYS_MAIL_ADDENDUM,
      CH8_JOURNAL_AFTER_WANGHO_FINAL_ADDENDUM,
    ]
      .filter(Boolean)
      .join('\n\n');

    const j8Entry: JournalEntry = {
      id: CH8_JOURNAL_SCRIPT.id,
      title: CH8_JOURNAL_SCRIPT.title,
      date: CH8_JOURNAL_SCRIPT.date,
      mood: CH8_JOURNAL_SCRIPT.mood,
      body: fullCh8Body,
    };

    return [j8Entry, ...baseEntries];
  }

  return baseEntries;
}

export const INITIAL_JOURNAL: JournalEntry[] = getJournalForChapter(1);

export const CH5_JOURNAL_SCRIPT: JournalScriptedIntro =
  loadJournalScriptedIntro('j5') ?? {
    id: 'j5',
    title: 'Day 05 — Weighing the Offer',
    mood: 'Cautious',
    date: 'Sunday, Oct 25',
    prefilledText:
      'The Chief Lieutenant is gone and every local channel at the station has gone dark. Whoever messaged me from that blocked number already knows Inspector Kang Minhyeok by name. ',
    typedText:
      "I'm thinking about accepting this unknown number's proposal—only if we meet somewhere public and safe. If they truly answer to the inspector, they might be my only real ally left in Gyeong-gwan.",
  };

export const CH5_JIHOON_DINNER_STORY: IgStoryItem = {
  id: 'ig-story-jihoon-ch5',
  accountId: 'jihoon',
  imageUrl: resolveAssetUrl('/assets/aistudio/image_9fab2999.png')!,
  caption: 'stop to get food.',
  taggedHandle: '@suhwan.p',
  taggedAccountId: 'suhwan',
  location: 'Seongnam Drive-Thru',
  time: '6m',
};

export const CH6_SIWOO_GAS_STORY: IgStoryItem = {
  id: 'ig-story-siwoo-mon2am',
  accountId: 'siwoo',
  imageUrl: resolveAssetUrl('/assets/aistudio/image_f68fb420.png')!,
  caption: '04:00 AM.',
  taggedHandle: '@dohyeon.vip',
  taggedAccountId: 'dohyeon',
  location: 'Outskirts Self-Service Station',
  time: 'Mon · 04:00 AM',
};

export const CH5_INSPECTOR_CALL_SCRIPT: {
  id: string;
  name: string;
  subtitle: string;
  number: string;
  durationSeconds: number;
  lines: CallScriptLine[];
} = {
  id: 'ch5-morning-call',
  name: 'Inspector Kang Minhyeok',
  subtitle: 'New Police Chief · GGPD',
  number: '+82 10-4402-0199',
  durationSeconds: 74,
  lines: [
    {
      id: 'call-1',
      speaker: 'Inspector Kang',
      atSeconds: 1,
      kind: 'dialogue',
      text: "Sanghyeok, good—you picked up. Park Dohyeon is here at the station completely losing it, yelling that he has the right to investigate these murders too.",
    },
    {
      id: 'call-2',
      speaker: 'Inspector Kang',
      atSeconds: 7,
      kind: 'dialogue',
      text: "Stay on the line. I'm leaving this call open while I deal with him so you can hear what he's saying.",
    },
    {
      id: 'call-3',
      speaker: 'Park Dohyeon ',
      atSeconds: 13,
      kind: 'dialogue',
      text: "You can't shut me out of this investigation! I have every right to dig into what's happening in this town just like your precinct does!",
    },
    {
      id: 'call-4',
      speaker: 'Lee Sanghyeok (Internal)',
      atSeconds: 20,
      kind: 'thought',
      text: "Wait... He's has been using his father's police badge and credentials to probe local patrol routes, acting completely on his own.",
    },
    {
      id: 'call-5',
      speaker: 'Park Dohyeon ',
      atSeconds: 27,
      kind: 'dialogue',
      text: "While you're sitting behind a desk, someone else died last night. I don't know who the victim is yet, but another person is dead!",
    },
    {
      id: 'call-6',
      speaker: 'Inspector Kang',
      atSeconds: 34,
      kind: 'dialogue',
      text: "Hold on—how do you even know someone died last night if we haven't received a single report yet?!",
    },
    {
      id: 'call-7',
      speaker: 'Park Dohyeon',
      atSeconds: 40,
      kind: 'dialogue',
      text: "Because I've been investigating on my own! Stop wasting time and check the city before it's too late!",
    },
    {
      id: 'call-8',
      speaker: 'Inspector Kang',
      atSeconds: 47,
      kind: 'dialogue',
      text: "Enough. Take him out of my office and keep him out of restricted files—now.",
    },
    {
      id: 'call-9',
      speaker: 'Inspector Kang',
      atSeconds: 53,
      kind: 'dialogue',
      text: "Sanghyeok, you still there? On top of that—",
    },
    {
      id: 'call-10',
      speaker: 'Unknown Woman',
      atSeconds: 57,
      kind: 'dialogue',
      text: "Excuse me—Inspector! I need to file a restraining order against Han Wangho right now!",
    },
    {
      id: 'call-11',
      speaker: 'Inspector Kang',
      atSeconds: 62,
      kind: 'dialogue',
      text: "Ma'am, you can't just walk into my office—restraining orders aren't handled through me. Please speak with the clerk at the front desk.",
    },
    {
      id: 'call-12',
      speaker: 'Unknown Woman',
      atSeconds: 67,
      kind: 'dialogue',
      text: "No! I insist on speaking to someone in charge who will actually do something about him today—",
    },
    {
      id: 'call-13',
      speaker: 'Signal Lost',
      atSeconds: 71,
      kind: 'system',
      text: 'The line clicks sharply and cuts out mid-sentence.',
    },
  ],
};

export const CH6_JOURNAL_AFTER_WANGHO_ADDENDUM =
  loadJournalAddendumById('ch6_wangho') ??
  "Update (10:52): Checked Wangho's social feeds—nothing violent, only an obsession over proving someone in his neighborhood is his brother. Soon after, Wangho messaged saying a neighbor called the police to file a report on him; he insists Geumjae is his missing brother and suspects Geumjae's adoptive mother may be tied to the 2008 killer.";

export const CH6_JOURNAL_AFTER_SAFARI_ADDENDUM =
  loadJournalAddendumById('ch6_safari') ??
  "Update (10:56): Searched online for the 2008 missing children records in South Korea. Archived bulletins describe a woman seen carrying a bundled toddler near the rail overpass two days after the attack—and an irregular late birth filing in November 2008 tied to a former Old District household worker. Wangho's suspicion about that resident can't be dismissed anymore.";

export const CH6_BABY_CASE_WANGHO_ADDENDUM =
  "- Geumjae Connection (Ch. 6 · 10:52): Han Wangho confirmed Geumjae's mother is the neighbor trying to file a restraining order against him at the precinct. Age aligns (Geumjae is 20), and Wangho suspects Geumjae's adoptive mother may have ties to the 2008 perpetrator.";

export const CH6_BABY_CASE_SAFARI_ADDENDUM =
  '- Safari Archive & Reports (Ch. 6 · 10:56): Cold Case #GG-0814 + GGPD Field Report log a witness seeing a woman carry a crying toddler in a wool blanket near the rail overpass 420m from the scent trail, plus a delayed November 2008 home-birth filing under a relocated guardian who once worked domestic shifts in the Old District and returned this semester.';

export const CH6_INSPECTOR_BROTHER_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch6-mail-kang-brother') ?? {
    id: 'ch6-mail-kang-brother',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Confidential: Secret Records on Wangho's Lost Brother",
    time: '14:30',
    body: '',
  };

export const CH6_MINSEOK_IG_DM_INTRO_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-intro-1',
    sender: 'me',
    time: '14:37',
    text: "Hi Minseok, sorry to message you out of nowhere. I'm Lee Sanghyeok. I was living in Dorm with Minhyung.",
  },
  {
    id: 'ms-intro-2',
    sender: 'me',
    time: '14:37',
    text: "I'm really sorry for your loss. We've been sorting through a few things left behind in his room, and there are some personal belongings of his I think he'd want someone close to him to have. Can we meet?",
  },
];

export const CH6_HYUNJUN_MINSEOK_ADDRESS_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch6-hj-addr-1',
    sender: 'me',
    time: '17:10',
    text: 'Hey Hyunjun, ddo you happen to know where Minseok lives?',
  },
  {
    id: 'ch6-hj-addr-2',
    sender: 'them',
    time: '17:11',
    delayMs: 3200,
    text: 'he lives at that Seongnam side-street house just off Seongnam-ro, a few blocks past the corner bakery.',
  },
  {
    id: 'ch6-hj-addr-3',
    sender: 'them',
    time: '17:11',
    delayMs: 3000,
    text: 'He shares the house with Jung Jihoon and Kim Hyukkyu, the nurse. Why, did he message you back?',
  },
  {
    id: 'ch6-hj-addr-4',
    sender: 'me',
    time: '17:12',
    text: "Not yet, no. I still have some of Minhyung's things he left behind in our room, so I'm going to head over and drop them off for him.",
  },
  {
    id: 'ch6-hj-addr-5',
    sender: 'them',
    time: '17:13',
    delayMs: 2800,
    text: 'Be careful walking over there, just let me know once you head back.',
  },
];

export const CH6_JOURNAL_AFTER_KANG_HYUNJUN_ADDENDUM =
  loadJournalAddendumById('ch6_kang_hyunjun') ??
  "Update (17:13): Checked Geumjae's socials—nothing useful, not even a photo of him. Sent an encrypted email to Inspector Kang asking if there were any sealed files on Wangho's brother, then liked two of Minseok's Instagram posts and sent him a polite DM explaining I was Minhyung's dormmate and had some things he left behind. Kang replied that neither he nor his colleagues have anything beyond published records, noted the woman at the station wanted a restraining order because Wangho kept following her family asking for a DNA test, and stressed our priority is identifying the killer. Two hours passed with still no reply from Minseok, so I asked Hyunjun where he lives—Seongnam Side-Street House off Seongnam-ro, shared with Jung Jihoon and Kim Hyukkyu. Heading over now to take Minhyung's things to him.";

export const CH6_NOTE_AFTER_KANG_HYUNJUN_ADDENDUM =
  "- Ch. 6 Afternoon (17:13): Geumjae's X & Instagram have zero photos of him. Inspector Kang confirmed no sealed records exist on Wangho's brother beyond public files, noted Wangho has been following Geumjae's family demanding a DNA test, and reiterated our top priority is identifying the killer. Messaged Minseok politely on IG about Minhyung's belongings (no reply after 2 hours). Hyunjun confirmed Minseok lives at Seongnam Side-Street House off Seongnam-ro with Jung Jihoon and Kim Hyukkyu; going over now to drop off Minhyung's things.";

export type { BlackScreenSubtitleBeat };

export const CH6_KYU_DOORSTEP_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch6-kyu-doorstep') ?? {
    id: 'narration-ch6-kyu-doorstep',
    chapter: 6,
    title: 'Doorstep Confrontation with Kyu',
    location: 'Seongnam Side-Street House',
    dateTime: 'Mon, Oct 26 · 17:40',
    summary:
      "Sanghyeok brings Minhyung's box to Minseok's address and meets Kim Hyukkyu at the door, learning Minseok vanished after a fight.",
    beats: [],
  };

export const CH6_KYU_DOORSTEP_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH6_KYU_DOORSTEP_NARRATION_MEMO.beats;

export const CH6_JOURNAL_AFTER_KYU_ADDENDUM =
  loadJournalAddendumById('ch6_kyu') ??
  'Update (17:45): Reached the Seongnam side-street house Hyunjun gave me, only for Kim Hyukkyu (Kyu) to answer the door. He refused to take anything from a stranger at first until I explained I was Minhyung’s dormmate, posed no danger, and offered to meet elsewhere at another time. Kyu then admitted Minseok has been missing since yesterday, he suspects Minseok fled with Kwanghee after an intense fight between them, and says he has no idea where Minseok is or whether he’ll ever come back.';

export const CH6_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch6-wh-night-1',
    sender: 'me',
    time: '22:00',
    text: "Wangho, I wanted to update you honestly tonight. I couldn't find any more information about your missing brother, not online and not through my contacts at the precinct.",
  },
  {
    id: 'ch6-wh-night-2',
    sender: 'me',
    time: '22:00',
    text: "Even so, I promise I'll do everything I can to help convince Geumjae to take a DNA test, even if it's just to put everyone's mind at ease.",
  },
  {
    id: 'ch6-wh-night-3',
    sender: 'them',
    time: '22:01',
    delayMs: 3400,
    text: '...Thank you, Sanghyeok. Honestly, just hearing that from you takes some of the weight off.',
  },
  {
    id: 'ch6-wh-night-4',
    sender: 'them',
    time: '22:02',
    delayMs: 3800,
    text: "To be completely honest, I've felt completely lost these past few days. I don't even know how I'm supposed to act anymore. And it still surprises me how quickly you trusted me.",
  },
  {
    id: 'ch6-wh-night-5',
    sender: 'them',
    time: '22:03',
    delayMs: 3600,
    text: "It's been a really long time since I could talk this openly with someone around my own age without feeling judged or pressured.",
  },
  {
    id: 'ch6-wh-night-6',
    sender: 'me',
    time: '22:04',
    text: "You don't have to carry all of this by yourself.",
  },
  {
    id: 'ch6-wh-night-7',
    sender: 'them',
    time: '22:05',
    delayMs: 3500,
    text: '...Saying things like that so easily. You make it way too easy to rely on you.',
  },
  {
    id: 'ch6-wh-night-8',
    sender: 'them',
    time: '22:05',
    delayMs: 3200,
    text: "Honestly, whenever my phone lights up lately, I catch myself hoping it's you. I feel a lot calmer just knowing you're close by.",
  },
  {
    id: 'ch6-wh-night-9',
    sender: 'me',
    time: '22:06',
    text: "I'll make sure to keep checking in.",
  },
  {
    id: 'ch6-wh-night-10',
    sender: 'them',
    time: '22:07',
    delayMs: 3000,
    text: "Let me walk you back properly next time we meet.",
  },
  {
    id: 'ch6-wh-night-11',
    sender: 'me',
    time: '22:08',
    text: "Deal. I'm going to try to get some sleep now. There's still a lot left to investigate tomorrow. Good night, Wangho.",
  },
  {
    id: 'ch6-wh-night-12',
    sender: 'them',
    time: '22:08',
    delayMs: 2600,
    text: 'Good night, hyung. Sleep well.',
  },
];

export const CH6_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch6_wangho_night') ??
  "Update (22:08): Messaged Wangho back at 22:00 to tell him neither online records nor my police contacts turned up anything more about his brother, though I promised to do everything I can to persuade Geumjae into taking a DNA test just to give everyone peace of mind. Wangho opened up more than ever—admitting he feels lost, surprised I trusted him so fast, and grateful to finally speak freely with someone his own age without pressure or judgment. Turning in for the night now; there is still far too much left to uncover tomorrow.";

export const CH7_MINSEOK_STATEMENT_RECORDING: VoiceRecordingItem =
  loadRecordingScript('chapter7_minseok_statement') ?? {
    id: 'chapter7_minseok_statement',
    title: 'Ryu Minseok — Precinct Statement',
    date: 'Oct 27 · 09:42',
    durationSeconds: 243,
    lines: [],
  };

const EMAIL_RECORDINGS_MAP: Record<string, VoiceRecordingItem> = {
  chapter7_minseok_statement: CH7_MINSEOK_STATEMENT_RECORDING,
  chapter3_living_room: LIVING_ROOM_RECORDING_SCRIPT,
  chapter5_bistro: CH5_BISTRO_RECORDING_SCRIPT,
};

const resolveEmailRecording = (recordingId: string) =>
  EMAIL_RECORDINGS_MAP[recordingId];

export const CH4_NEW_OFFICER_MAIL: MailItem =
  loadEmailById('ch4-new-officer-mail', resolveEmailRecording) ?? {
    id: 'ch4-new-officer-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Case Handover: Gyeong-gwan Task Force Reassignment',
    preview: '',
    body: '',
    time: '14:16',
    unread: true,
  };

export const CH5_INSPECTOR_WANGHO_MAIL: MailItem =
  loadEmailById('ch5-wangho-mail', resolveEmailRecording) ?? {
    id: 'ch5-wangho-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Protected Contact: Han Wangho',
    preview: '',
    body: '',
    time: '16:40',
    unread: true,
  };

export const CH6_INSPECTOR_KANG_REPLY_MAIL: MailItem =
  loadEmailById('ch6-kang-reply-mail', resolveEmailRecording) ?? {
    id: 'ch6-kang-reply-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Re: Confidential: Secret Records on Wangho's Lost Brother",
    preview: '',
    body: '',
    time: '15:10',
    unread: true,
  };

export const CH7_KANG_CLASS_CHECK_MAIL: MailItem =
  loadEmailById('ch7-kang-class-check-mail', resolveEmailRecording) ?? {
    id: 'ch7-kang-class-check-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Urgent — Are you in class right now?',
    preview: 'Are you in class right now?',
    body: '',
    time: '10:00',
    unread: true,
    quickReplyLabel: 'Reply',
  };

export const CH7_KANG_MINSEOK_AUDIO_MAIL: MailItem =
  loadEmailById('ch7-kang-minseok-audio-mail', resolveEmailRecording) ?? {
    id: 'ch7-kang-minseok-audio-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Voice File: Ryu Minseok's Official Statement",
    preview: '',
    body: '',
    time: '10:02',
    unread: true,
    audioAttachment: CH7_MINSEOK_STATEMENT_RECORDING,
  };

export const CH7_KANG_NIGHT_SUMMONS_MAIL: MailItem =
  loadEmailById('ch7-kang-night-summons-mail', resolveEmailRecording) ?? {
    id: 'ch7-kang-night-summons-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'CONFIDENTIAL — Precinct Meet Tonight (Escort Inbound)',
    preview:
      "Meet me at the precinct tonight. An unmarked unit will escort you in—we pulled the McDonald's and nearby CCTV and caught suspect movement.",
    body: '',
    time: '19:56',
    unread: true,
  };

export const CH7_SANGHYEOK_CLASS_REPLY_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch7-mail-sanghyeok-class-reply') ?? {
    id: 'ch7-mail-sanghyeok-class-reply',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Re: Urgent — Are you in class right now?',
    time: '10:01',
    body: '',
  };

export const CH7_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j7') ?? {
    id: 'j7',
    title: "Day 07 — The Survivor's Voice",
    body: "At 10:00 AM during class, Inspector Kang emailed asking if I was in class, then sent over Ryu Minseok's recorded precinct testimony. Minseok returned alive on foot early this morning after wandering lost in the woods since Sunday night. According to his statement, a violent fight erupted Sunday evening when Kyu came home and found Kwanghee with Jaehyuk—both Kyu and Jaehyuk fought with Kwanghee, Kyu kicked him out, Jihoon followed Jaehyuk outside, and Kyu never slept at home. Around 10 p.m., the masked Rabbit abducted Minseok from the house and dragged him to an abandoned building on the outskirts of town. Kwanghee showed up looking for him (likely lured by the killer), only for the Rabbit—speaking with a raspy, possibly voice-changed voice—to taunt him about burn scars caused by Kwanghee's family and call him just like his father. Minseok freed one wrist, knocked the revolver loose, and threw it to Kwanghee, but Kwanghee yelled for him to run instead of shooting right away. As Minseok fled, six shots echoed behind him and only the Rabbit silhouette remained standing. At the end of the tape, an investigative agent questioned Minseok suspiciously—pressing him on whether Kwanghee is truly dead and demanding the house's address, which Minseok only knew lies at the very edge of town past the road to the next city—before the recording cut off abruptly.",
    date: 'Tuesday, Oct 27',
    mood: 'Shaken',
  };

export const CH7_MINSEOK_IG_DM_OPENING: DirectMessageItem[] = [
  {
    id: 'ms-ch7-open-1',
    sender: 'them',
    time: '16:00',
    text: "Hi Sanghyeok... I'm so sorry it took me until today to reply to you.",
  },
  {
    id: 'ms-ch7-open-2',
    sender: 'them',
    time: '16:00',
    text: "A lot of awful things happened.",
  },
  {
    id: 'ms-ch7-open-3',
    sender: 'them',
    time: '16:01',
    text: "I do still want to receive Minhyung's things, thank you for keeping them safe... I'm just hesitating right now because I'm scared to even stay inside my own house, especially now that the police started treating me and the other guys like suspects.",
  },
];

export const CH7_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-ch7-1',
    sender: 'me',
    time: '16:02',
    text: "Hey Minseok, don't apologize at all. Take all the time you need. I wasn't super close to Minhyung since I only lived in the dorm with him for about a month, and even if he could be a little full of himself sometimes, he was genuinely a good, kind person. I know his things belong with people who actually cared about him.",
  },
  {
    id: 'ms-ch7-2',
    sender: 'them',
    time: '16:03',
    delayMs: 7200,
    text: "He really could be a showoff sometimes, yeah... thank you for saying that.",
  },
  {
    id: 'ms-ch7-3',
    sender: 'them',
    time: '16:03',
    delayMs: 7600,
    text: "I had to go down to the police station earlier today, and instead of just helping me, the officers actually started suspecting me.",
  },
  {
    id: 'ms-ch7-4',
    sender: 'me',
    time: '16:04',
    text: 'Wait... what do you mean? Why did you have to go to the precinct?',
  },
  {
    id: 'ms-ch7-5',
    sender: 'them',
    time: '16:05',
    delayMs: 7000,
    text: "I shouldn't even be talking about it, honestly... I hesitated all afternoon, but it's probably going to hit the news in a few hours anyway.",
  },
  {
    id: 'ms-ch7-6',
    sender: 'them',
    time: '16:05',
    delayMs: 8200,
    text: "I was kidnapped by the killer, He took me out to some ruined house, and he murdered my friend right in front of me.",
  },
  {
    id: 'ms-ch7-7',
    sender: 'them',
    time: '16:06',
    delayMs: 9200,
    text: "I escaped and spent the whole night lost in the woods. I walked more than 20 km on foot thinking I was going to die out there in those trees before I finally stumbled onto the road and kept walking all the way back toward town.",
  },
  {
    id: 'ms-ch7-8',
    sender: 'them',
    time: '16:06',
    delayMs: 7600,
    text: "I was terrified of getting anywhere near the house or the city while the killer might still be waiting there.",
  },
  {
    id: 'ms-ch7-9',
    sender: 'me',
    time: '16:07',
    text: "I'm so sorry you had to go through something that horrific. You survived an impossible night and made it back.",
  },
  {
    id: 'ms-ch7-10',
    sender: 'them',
    time: '16:08',
    delayMs: 7000,
    text: "Thank you... seriously, just hearing someone believe me without interrogating me helps more than you know.",
  },
  {
    id: 'ms-ch7-11',
    sender: 'them',
    time: '16:08',
    delayMs: 8600,
    text: "I just don't feel safe at home anymore. The killer came right into our house... I mean, I know I'm the one who opened the door, I trusted way too easily. I'm really, really scared to stay in this city, and the worst part is we aren't even allowed to leave.",
  },
  {
    id: 'ms-ch7-12',
    sender: 'me',
    time: '16:09',
    text: "I'm here to help however I can. You can stay at the dorm if you don't want to be alone in that house tonight... though honestly, I don't think anywhere in town is truly safe right now. I don't want to lie to you and promise you'll be completely safe here, but wherever you feel even a little better, that's okay with me.",
  },
  {
    id: 'ms-ch7-13',
    sender: 'them',
    time: '16:10',
    delayMs: 6800,
    text: "Thanks, I'm going to think about it, see you later....",
  },
];

export const CH7_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM =
  loadJournalAddendumById('ch7_minseok_dm') ??
  "Update (16:10): Checked Kyu's furious posts alongside Jihoon's unsettling remarks on X, plus Jihoon's Sunday night food-stop story with Suhwan and Siwoo's 4:00 AM Monday gas station story tagging Dohyeon on Instagram, then Minseok finally replied to my Instagram DM at 16:00. Shaken and afraid to return home with police suspecting him and the others, he confirmed he still wants Minhyung's belongings. Playing along as though I hadn't heard Kang's recording, I listened as Minseok opened up about the abduction, Kwanghee's disappearance, walking over 20 km injured through the woods, and fearing the killer inside his own home. Offered to let him stay with me if it helps, without lying that anywhere in Gyeong-gwan is safe.";

export const CH7_KANG_REPORT_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch7-mail-kang-report') ?? {
    id: 'ch7-mail-kang-report',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Follow-up: Minseok Statement, Social Media & Verification Requests',
    time: '16:12',
    body: '',
  };

export const CH7_JOURNAL_AFTER_KANG_REPORT_ADDENDUM =
  loadJournalAddendumById('ch7_kang_report') ??
  "Update (16:12): After talking with Minseok and returning to my thoughts, I emailed Inspector Kang to report what I found—Jihoon allegedly being at McDonald's with Suhwan on Sunday night, and Son Siwoo being out with Park Dohyeon at 4:00 AM Monday. I asked Kang to check whether Kyu was at the hospital even though Minseok said he had just returned from his shift, and to pull the McDonald's security camera footage to verify when Jihoon arrived and left.";

export const CH7_WANGHO_URGENT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch7-wh-urgent-1',
    sender: 'them',
    time: '16:14',
    text: "Sanghyeok, sorry for messaging out of nowhere—it's urgent.",
  },
  {
    id: 'ch7-wh-urgent-2',
    sender: 'them',
    time: '16:14',
    text: 'Geumjae just showed up here at my house. He said he agreed to take the DNA test, but it has to be kept completely hidden from his mother.',
  },
];

export const CH7_WANGHO_URGENT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch7-wh-urgent-step-1',
    sender: 'me',
    time: '16:15',
    text: 'Wait, seriously? Do you need any help with that...?',
  },
  {
    id: 'ch7-wh-urgent-step-2',
    sender: 'them',
    time: '16:15',
    delayMs: 3000,
    text: "I honestly don't even know...",
  },
  {
    id: 'ch7-wh-urgent-step-3',
    sender: 'them',
    time: '16:16',
    delayMs: 3600,
    text: "I'm terrified that woman is going to find out and come here to make a huge scene.",
  },
  {
    id: 'ch7-wh-urgent-step-4',
    sender: 'me',
    time: '16:16',
    text: "I'll come down to the hospital and wait there with you. Which clinic are you taking him to?",
  },
  {
    id: 'ch7-wh-urgent-step-5',
    sender: 'them',
    time: '16:17',
    delayMs: 3200,
    text: 'Thank you so much, Sanghyeok... seriously, just hearing that takes a huge weight off.',
  },
  {
    id: 'ch7-wh-urgent-step-6',
    sender: 'them',
    time: '16:17',
    delayMs: 3600,
    text: "I just don't know how long the lab paperwork and test are going to take, and I really don't want to waste your afternoon making you wait around.",
  },
  {
    id: 'ch7-wh-urgent-step-7',
    sender: 'me',
    time: '16:18',
    text: "You're not wasting my time at all—I want to help you however I can. At this point, getting to the bottom of this has become a personal priority for me too.",
  },
  {
    id: 'ch7-wh-urgent-step-8',
    sender: 'me',
    time: '16:18',
    text: "And if Geumjae's mother does show up, I can try talking to her quietly and defusing things before she causes any scene. Send me the wing—I'm already on my way.",
  },
  {
    id: 'ch7-wh-urgent-step-9',
    sender: 'them',
    time: '16:19',
    delayMs: 3000,
    text: "We're heading to the outpatient diagnostic wing at Gyeong-gwan General Hospital. Thank you again, Sanghyeok... see you soon.",
  },
];

export const CH7_JOURNAL_AFTER_WANGHO_URGENT_ADDENDUM =
  loadJournalAddendumById('ch7_wangho_urgent') ??
  "Update (16:19): Right after I emailed Inspector Kang, Wangho sent an urgent message—Geumjae unexpectedly showed up at his house and agreed to take the DNA test, on the condition that it stays completely secret from his mother. Wangho was anxious about her finding out and causing a scene, so I told him I'd meet him at the hospital and wait with him. Even though he thanked me and worried about wasting my time, I made sure he knew I want to help however I can—finding the truth behind 2008 has become personal to me too, and if the woman shows up, I can try talking her down quietly without making a scene.";

export const CH7_HOSPITAL_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch7-hospital-observation') ?? {
    id: 'narration-ch7-hospital-observation',
    chapter: 7,
    title: 'Hospital Hallway',
    location: 'Gyeong-gwan General Hospital',
    dateTime: 'Tue, Oct 27 · 19:00',
    summary:
      "Waiting outside Geumjae's blood draw room with Wangho, Sanghyeok spots known suspects.",
    beats: [],
  };

export const CH7_HOSPITAL_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH7_HOSPITAL_NARRATION_MEMO.beats;

export const CH7_HOSPITAL_POCKET_NOTE: NoteItem = {
  id: 'note-ch7-hospital-pocket',
  title: 'Pocket Note — General Hospital (19:05)',
  updatedAt: 'Oct 27 · 19:10',
  body: `LIVE OBSERVATIONS (TYPED FROM COAT POCKET):
- Location: Gyeong-gwan General Hospital (Outpatient Diagnostic / ER Transition)
- Time: 19:00
- Wooje (@wooje_z): Spotted near outpatient coffee machine, hood up, hunched behind brochure pillar acting like a lookout or tailing Wangho. Wearing an extremely expensive limited-edition designer sports jacket with specific sleeve embroidery. Left through the automatic glass doors right before draw finished.
- Son Siwoo (@sihaos): In ER pharmacy side queue—agitated, glancing over shoulder, tapping foot. Tried to fill a controlled medication using a crumpled prescription missing a required signature and messy cash (wrinkled bills + loose coins, strange for someone in his rich circle). Clerk refused; Siwoo argued aggressively, grabbed slip back before security arrived, bumped straight past me without looking back.`,
};

export const CH7_JOURNAL_AFTER_HOSPITAL_ADDENDUM =
  loadJournalAddendumById('ch7_hospital') ??
  "Update (19:10): Met Wangho outside the blood draw room at Gyeong-gwan General Hospital at 19:00 while Geumjae went inside for the DNA test. Keeping watch near the glass doors, I caught Wooje lurking behind an outpatient brochure pillar with his hood up in a limited-edition embroidered designer jacket—either tailing Wangho or acting as a lookout. Moving casually toward the water dispenser to avoid tipping him off, I also spotted Son Siwoo at the ER pharmacy desperately trying to push through an unsigned controlled-medication prescription with crumpled bills and loose change before bolting past me prior to security arriving. Stayed calm to reassure Wangho while logging both sightings into a pocket note as Wooje slipped out the automatic doors.";

export const CH7_WANGHO_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch7-wh-night-1',
    sender: 'them',
    time: '19:45',
    text: 'Made it back safely, hyung. Just wanted to thank you again for coming down to the hospital and waiting there with me.',
  },
  {
    id: 'ch7-wh-night-2',
    sender: 'them',
    time: '19:45',
    text: "Geumjae got back home without his mother suspecting a thing. The only thing is they didn't tell us exactly when the test result is going to come out...",
  },
];

export const CH7_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch7-wh-night-step-1',
    sender: 'me',
    time: '19:46',
    text: "Don't worry too much about that. DNA tests and lab panels usually take a few days to come back anyway—try not to let it keep you on edge tonight.",
  },
  {
    id: 'ch7-wh-night-step-2',
    sender: 'them',
    time: '19:47',
    delayMs: 3200,
    text: 'You always know how to calm me down right when my head starts spinning...',
  },
  {
    id: 'ch7-wh-night-step-3',
    sender: 'them',
    time: '19:47',
    delayMs: 3600,
    text: 'Honestly, having you standing there next to me in that hallway made the whole night feel way less suffocating. Even with everything falling apart around us, being close to you feels strangely safe.',
  },
  {
    id: 'ch7-wh-night-step-4',
    sender: 'me',
    time: '19:48',
    text: "I'm glad I was there with you too, Wangho. Whenever you need someone watching your back, just call me.",
  },
  {
    id: 'ch7-wh-night-step-5',
    sender: 'them',
    time: '19:49',
    delayMs: 3400,
    text: "Careful saying things like that so easily... I'm really going to start looking forward to seeing you more than I probably should.",
  },
  {
    id: 'ch7-wh-night-step-6',
    sender: 'them',
    time: '19:49',
    delayMs: 3200,
    text: "Anyway, I should head out now—I'm going out to game with Wooje for a bit to clear my head. Let's talk tomorrow, okay?",
  },
  {
    id: 'ch7-wh-night-step-7',
    sender: 'me',
    time: '19:50',
    text: 'Alright. Have a good night, get home safe, and message me tomorrow.',
  },
  {
    id: 'ch7-wh-night-step-8',
    sender: 'them',
    time: '19:51',
    delayMs: 2800,
    text: 'Good night, Sanghyeok. Talk tomorrow.',
  },
];

export const CH7_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch7_wangho_night') ??
  "Update (19:51): Returned to Dorm 304 after the hospital. Wangho texted thanking me for coming and worried over not knowing when Geumjae's DNA results would come out; I told him lab matches can take a few days and urged him not to stress tonight. For a few moments that quiet closeness between us crept back in again before he said he was heading out to game with Wooje and we promised to talk tomorrow. Still—I can't shake what Wooje was actually doing lurking in that hospital hallway earlier, even if Wangho told me not to suspect him.";

export const CH7_JOURNAL_AFTER_KANG_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch7_kang_night') ??
  "Update (19:56): Inspector Kang just sent a confidential email ordering me to meet him at precinct headquarters tonight—sending an unmarked unit to escort me quietly so nobody catches us together. They pulled the McDonald's security cameras along with CCTV from several nearby establishments and caught clear suspect movement. Heavy work ahead before dawn.";

export const CH8_JOURNAL_SCRIPT: JournalScriptedIntro =
  loadJournalScriptedIntro('j8') ?? {
    id: 'j8',
    title: 'Day 08 — Overnight CCTV Log',
    mood: 'Exhausted',
    date: 'Wednesday, Oct 28',
    prefilledText:
      "Just walked out of the police precinct as the sun started rising. Spent the entire night with Inspector Kang going frame by frame through the surveillance footage pulled from McDonald's and the surrounding streets.\n\n[McDonald's & Public Streets Timeline — Sunday Night / Early Monday]\n• 22:30 – 23:58: Jihoon and Suhwan appear sitting at a table inside the diner. At 23:12, Jihoon takes the exact photo he posted on his Instagram story—proving it wasn't an old throwback, it was taken in real time.\n• 00:05: Traffic cameras pick both of them up walking along the main avenue, completely ignoring the curfew and the Bunny Killer warnings echoing over local radio.\n• 00:20: They cut past the 24-hour supermarket parking lot and head straight toward the gates of Gyeong-gwan University campus.\n• The Blind Spot: The campus has no internal CCTV on the cross paths. Jihoon and Suhwan vanish into the university's blind spots for more than four hours.\n• 04:45 – 05:00: The exact same supermarket and avenue cameras catch them making the reverse trip, walking back exhausted toward Suhwan's house. The McDonald's timestamp lines up with the story, yet that 00:20 to 04:45 gap inside a deserted, unlit campus during a curfew leaves a massive hole. What were two college students doing in there all night?\n\n[Gas Station Convenience Camera — Secondary Highway Exit]\nInspector Kang scrubbed ahead on a poorly angled camera mounted outside a gas station convenience store near the secondary highway exit:\n• 03:40 AM: Two figures pull in on a motorcycle with no visible license plate, both wearing heavy black hoodies with the hoods drawn tight.\n• The Visual Match: From their build, posture, and the distinct luxury designer sweatpants pattern—the exact same style I saw hours earlier at the hospital—Kang and I confirmed they are Park Dohyeon and Son Siwoo.\n• The Strange Contact: The bike pulls up beside a dark sedan with heavily tinted windows. Siwoo climbs off the back seat and hands a thin envelope or small package through to the driver.\n• 04:55 AM: Just before 05:00 AM, the motorcycle accelerates around the camera's blind spot and disappears onto the secondary highway. This matches what I already found on X (coded posts at 04:00 AM from the gas station), proves a third party in the dark sedan is involved, and connects directly to Siwoo's desperate attempt at the ER pharmacy to buy controlled prescription painkillers with loose change.\n\n",
    typedText:
      "Kang also pulled one final clip: at 21:45, Kyu shows up at the convenience store two blocks from the hospital where he works, buying a coffee and a bottle of water—the only street footage of Kyu anywhere. After reviewing every file frame by frame until dawn, the police team found no other faces from the dossiers on public cameras. Heading back to Dorm 304 now with two secrets I didn't tell Kang: Wooje was at the hospital wearing Dohyeon's jacket and watching Wangho and Geumjae, and Siwoo tried to buy controlled prescription medication without a valid signature.",
  };

export const CH8_MINSEOK_IG_DM_OPENING: DirectMessageItem[] = [
  {
    id: 'ms-ch8-open-1',
    sender: 'them',
    time: '08:15',
    text: "Hey Sanghyeok, sorry to bother you this morning... Could you bring Minhyung's belongings to college today?",
  },
  {
    id: 'ms-ch8-open-2',
    sender: 'them',
    time: '08:15',
    text: 'I still really want them, and honestly meeting somewhere busy on campus feels much safer right now than going back near my house.',
  },
];

export const CH8_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-ch8-1',
    sender: 'me',
    time: '08:16',
    text: "Of course",
  },
  {
    id: 'ms-ch8-2',
    sender: 'them',
    time: '08:17',
    delayMs: 3200,
    text: "Thank you so much, Sanghyeok. Just text me when you're near the front gate so I can come meet you.",
  },
  {
    id: 'ms-ch8-3',
    sender: 'me',
    time: '08:18',
    text: "Will do. Stay somewhere crowded around campus until I get there, alright?",
  },
];

export const CH8_HYUNJUN_FALLBACK_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch8-hj-open-1',
    sender: 'them',
    time: '12:00',
    text: 'Did you see?!',
  },
  {
    id: 'ch8-hj-open-2',
    sender: 'them',
    time: '12:00',
    text: 'https://gyeonggwan-herald.kr/news/twinskulls-campus-woods',
    articleAttachment: {
      articleId: 'twinskulls-influencers-murder',
      title:
        'TWINSKULLS INFLUENCERS BRUTALLY MURDERED INSIDE TENT DURING CAMPUS WOODS LIVESTREAM',
      source: 'gyeonggwan-herald.kr · Breaking News',
      url: 'https://gyeonggwan-herald.kr/news/twinskulls-campus-woods',
    },
  },
];

export const CH8_HYUNJUN_FALLBACK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch8-hj-step-1',
    sender: 'me',
    time: '12:01',
    text: "I'm opening the link right now—what happened?",
  },
  {
    id: 'ch8-hj-step-2',
    sender: 'them',
    time: '12:01',
    delayMs: 2600,
    text: 'My god, look at this brutality...',
  },
  {
    id: 'ch8-hj-step-3',
    sender: 'them',
    time: '12:01',
    delayMs: 3200,
    text: "At least those guys won't be posting garbage anymore... but my god...",
  },
  {
    id: 'ch8-hj-step-4',
    sender: 'them',
    time: '12:02',
    delayMs: 3800,
    text: 'They were livestreaming inside a tent in the woods right behind campus and the Bunny just appeared out of nowhere. He murdered both of them inside the tent off-camera, and the stream stayed live for a few minutes before the platform took it completely down.',
  },
  {
    id: 'ch8-hj-step-5',
    sender: 'them',
    time: '12:02',
    delayMs: 3800,
    text: "The police found their bodies this morning with precise stab wounds—both died right there on the spot. The killer isn't even afraid to hide anymore... he's going to destroy this whole city, Sanghyeok.",
  },
  {
    id: 'ch8-hj-step-6',
    sender: 'me',
    time: '12:03',
    text: 'Hyunjun, listen to me—breathe. Close the news feed and stay away from the windows. Do not go anywhere near the campus woods.',
  },
  {
    id: 'ch8-hj-step-7',
    sender: 'them',
    time: '12:03',
    delayMs: 2800,
    text: "How am I supposed to stay calm?! He literally attacked people right behind the university in the middle of a broadcast! No one here is safe anymore!",
  },
  {
    id: 'ch8-hj-step-8',
    sender: 'me',
    time: '12:04',
    text: "I'm already on my way back to Dorm 304—I'll be home in just a few minutes. Lock the door from the inside and try to calm down until I get there, alright?",
  },
  {
    id: 'ch8-hj-step-9',
    sender: 'them',
    time: '12:04',
    delayMs: 2600,
    text: "Okay... okay, please hurry. I bolted the door and I'm waiting for you.",
  },
];

export const CH8_JOURNAL_AFTER_MINSEOK_ADDENDUM =
  loadJournalAddendumById('ch8_minseok_dm') ??
  "Update (08:18): Minseok messaged me on Instagram asking if I could bring Minhyung's belongings to university campus today since he feels safer meeting there than at his house. Told him I can bring some of Minhyung's things over and warned him to stay in busy public areas until I arrive.";

export const CH8_JOURNAL_AFTER_TWINSKULLS_ADDENDUM =
  loadJournalAddendumById('ch8_twinskulls') ??
  "Update (12:04): At noon, Hyunjun messaged me in a panic with a breaking news link—the TwinSkulls influencers were brutally murdered inside a tent in the woods right behind campus while livestreaming. The Bunny appeared suddenly and killed them inside the tent off-camera, and the stream stayed live for a few minutes before the platform took it completely down. Police found their bodies with precise stab wounds this morning; both died on the scene. Hyunjun is terrified the killer isn't even hiding anymore and will destroy this city—told him I'm heading back to Dorm 304 in a few minutes and to lock the door and calm down.";

export const CH8_DORM_MOON_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch8-dorm-moon') ?? {
    id: 'narration-ch8-dorm-moon',
    chapter: 8,
    title: "Dorm 304 — Moon's Accusation",
    location: 'Dorm 304 · Living Room',
    dateTime: 'Wed, Oct 28 · 15:00',
    summary:
      'Returning to Dorm 304 exhausted at 15:00, Sanghyeok and Hyunjun are confronted by Moon, who accuses them of being the killer, reveals he went to the police about a red car outside last night, and announces he is moving out.',
    beats: [],
  };

export const CH8_DORM_MOON_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH8_DORM_MOON_NARRATION_MEMO.beats;

export const CH8_JOURNAL_AFTER_MOON_ADDENDUM =
  loadJournalAddendumById('ch8_dorm_moon') ??
  "Update (15:10): Got back to Dorm 304 exhausted and collapsed onto the living room sofa while Hyunjun worked on his laptop—until Moon stormed through the front door around 3 PM in complete paranoia. He accused one of us of killing Minhyung and revealed he went to the police station to report seeing a red car pull up outside the dorm last night before driving off once the driver spotted him inside. Moon insisted the Bunny only uses Dorm 304 to change clothes, pointed straight at our skipped classes and late absences, and declared he already found a new place and is heading to the university to transfer out today. Hyunjun broke down crying in panic; I kept my face cold and brushed Moon off as rattled, though what he told the precinct makes keeping my cover tight twice as urgent.";

export const CH8_KANG_KEYS_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch8-mail-kang-dorm-keys') ?? {
    id: 'ch8-mail-kang-dorm-keys',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Urgent Question: Lee Minhyung Crime Scene & Dorm 304 Keys',
    time: '22:02',
    body: '',
  };

export const CH8_JOURNAL_AFTER_KANG_KEYS_MAIL_ADDENDUM =
  loadJournalAddendumById('ch8_kang_keys_mail') ??
  "Update (22:02): Woke up around 10 PM in my bedroom at Dorm 304 thinking back to what Moon said—claiming the killer has been visiting our dorm. I emailed Inspector Kang right away to ask whether police recovered Minhyung's dorm keys at the site where his body was found. If the keys weren't there, the killer could have stolen them straight off Minhyung to enter Dorm 304 freely.";

const CH8_WANGHO_FINAL_FALLBACK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch8-wf-1',
    sender: 'me',
    time: '22:04',
    text: 'Hey, are you still awake? Can we talk for a minute?',
  },
  {
    id: 'ch8-wf-2',
    sender: 'them',
    time: '22:04',
    delayMs: 1800,
    text: 'Hey, yeah I am awake.',
  },
  {
    id: 'ch8-wf-3',
    sender: 'them',
    time: '22:04',
    delayMs: 2200,
    text: 'Actually, I really wanted to talk too. I needed someone to vent to.',
  },
  {
    id: 'ch8-wf-4',
    sender: 'me',
    time: '22:05',
    text: 'Did Geumjae’s DNA test results come back yet?',
  },
  {
    id: 'ch8-wf-5',
    sender: 'them',
    time: '22:05',
    delayMs: 2200,
    text: 'Not yet, still waiting on the lab.',
  },
  {
    id: 'ch8-wf-6',
    sender: 'them',
    time: '22:05',
    delayMs: 2800,
    text: 'But something happened to me earlier today.',
  },
  {
    id: 'ch8-wf-7',
    sender: 'them',
    time: '22:05',
    delayMs: 3200,
    text: 'I went out to the market to grab some groceries, and on my way walking back home... I got mugged by some guy.',
  },
  {
    id: 'ch8-wf-8',
    sender: 'them',
    time: '22:06',
    delayMs: 3400,
    text: 'I could tell he was a young guy from his voice and the way he carried himself, though I couldn’t see his face properly. Still, I swear I’ve seen those eyes before—I’m almost positive he’s someone from our college.',
  },
  {
    id: 'ch8-wf-9',
    sender: 'me',
    time: '22:06',
    text: 'What?! Oh my god, Wangho... are you okay? Did he hurt you?',
  },
  {
    id: 'ch8-wf-10',
    sender: 'them',
    time: '22:06',
    delayMs: 2600,
    text: 'Yeah, I’m okay, I didn’t get hurt.',
  },
  {
    id: 'ch8-wf-11',
    sender: 'them',
    time: '22:07',
    delayMs: 3000,
    text: 'He only took my watch and a few pieces of jewelry and accessories. He didn’t even want my phone or wallet—just the accessories.',
  },
  {
    id: 'ch8-wf-12',
    sender: 'them',
    time: '22:07',
    delayMs: 3200,
    text: 'Honestly I think he must’ve been desperate for quick money. He didn’t even have a real weapon, just a kitchen knife. It scared the hell out of me though.',
  },
  {
    id: 'ch8-wf-13',
    sender: 'them',
    time: '22:07',
    delayMs: 2400,
    text: 'Still, I’ve got my phone and all my documents on me, so I’m fine.',
  },
  {
    id: 'ch8-wf-14',
    sender: 'me',
    time: '22:08',
    text: 'Did you go to the police to report it?',
  },
  {
    id: 'ch8-wf-15',
    sender: 'them',
    time: '22:08',
    delayMs: 2600,
    text: 'No... I was scared to go, and it’s already late anyway. I don’t even know what to think right now.',
  },
  {
    id: 'ch8-wf-16',
    sender: 'me',
    time: '22:08',
    text: 'Even if he looked desperate for money, you should still report it to the police.',
  },
  {
    id: 'ch8-wf-17',
    sender: 'them',
    time: '22:09',
    delayMs: 3000,
    text: 'I really don’t want to deal with the police right now over just a watch and some accessories.',
  },
  {
    id: 'ch8-wf-18',
    sender: 'them',
    time: '22:09',
    delayMs: 3000,
    text: 'I just want a little peace while waiting for the DNA test results to come back... and honestly, I’m terrified of that killer breaking into my house.',
  },
  {
    id: 'ch8-wf-19',
    sender: 'me',
    time: '22:10',
    text: 'I understand. I promise I’m going to do everything I can so things work out.',
  },
  {
    id: 'ch8-wf-20',
    sender: 'them',
    time: '22:10',
    delayMs: 2100,
    text: 'I really hope so, Sanghyeok.',
  },
  {
    id: 'ch8-wf-21',
    sender: 'me',
    time: '22:10',
    text: 'Are you really okay right now?',
  },
  {
    id: 'ch8-wf-22',
    sender: 'them',
    time: '22:11',
    delayMs: 2600,
    text: 'Yeah, I’m okay. Look—I’m safe at home.',
    imageUrl: resolveAssetUrl('/assets/aistudio/image_feced896.png'),
  },
  {
    id: 'ch8-wf-23',
    sender: 'me',
    time: '22:11',
    text: 'Seeing you safe at home makes me feel a lot better.',
  },
  {
    id: 'ch8-wf-24',
    sender: 'them',
    time: '22:11',
    delayMs: 2400,
    text: 'Wait—did something happen on your end tonight? You sounded tense when you texted.',
  },
  {
    id: 'ch8-wf-25',
    sender: 'me',
    time: '22:12',
    text: 'It’s nothing specific, just stressed out with everything going on lately. Tomorrow’s another day—I’ll feel better once I get back to work and my routine.',
  },
  {
    id: 'ch8-wf-26',
    sender: 'them',
    time: '22:12',
    delayMs: 2400,
    text: 'Okay... get some rest tonight, alright? Good night, Sanghyeok.',
  },
  {
    id: 'ch8-wf-27',
    sender: 'me',
    time: '22:12',
    text: 'Good night, Wangho. Lock up tight and rest well.',
  },
];

export const CH8_WANGHO_FINAL_SCRIPT: ScriptedChatStep[] =
  getTriggeredChatForChapter(8, 'unknown', 'ch8_wangho_final')?.script ??
  CH8_WANGHO_FINAL_FALLBACK_SCRIPT;

export const CH8_JOURNAL_AFTER_WANGHO_FINAL_ADDENDUM =
  loadJournalAddendumById('ch8_wangho_final') ??
  "Update (22:12): Needing someone to talk to after sending that email, I messaged Wangho on WhatsApp. Geumjae's DNA results aren't out yet, and Wangho admitted he was mugged earlier today walking back from the market by a young guy with a kitchen knife who only took his watch and accessories—leaving his phone and ID, though Wangho swears he recognized those eyes from campus. He's too afraid of drawing police attention right now and just wants peace until the test returns, terrified the killer might break into his house. I promised to do everything I can so things work out, got a quick photo from him confirming he's safe at home, blamed my own tension on campus stress, and wished him good night before turning in.";

export const CH9_KANG_KEYS_REPLY_MAIL: MailItem =
  loadEmailById('ch9-kang-keys-reply-mail', resolveEmailRecording) ?? {
    id: 'ch9-kang-keys-reply-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Re: Urgent Question: Lee Minhyung Crime Scene & Dorm 304 Keys',
    preview:
      "Only Minhyung's phone was found hidden inside an inner coat pocket—no dorm keys or other items are listed on the scene reports.",
    body: `Officer Lee Sanghyeok,\n\nI reviewed the crime scene property log and forensics inventory from Lee Minhyung's case first thing this morning.\n\nThe only item recovered on Minhyung's body was his cell phone—it was well hidden inside an inner pocket of his coat, almost as if he knew he was going to be attacked and tried to keep it concealed. There is no mention of dorm keys or any other objects anywhere in the reports.\n\nYou make a very good point. If his Dorm 304 keys weren't at the scene, the killer could have taken them straight off him. Also, the police are already aware of Moon Hyeonjun's report from yesterday, and extra security measures have been set around the college dormitories starting this morning.\n\nStay alert and watch your back inside the dorm.\n\nInspector Kang Minhyeok\nSpecial Investigation Unit · Gyeong-gwan`,
    time: '08:35',
    unread: true,
  };

export const CH9_HYUNJUN_GUARDS_FALLBACK_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch9-hj-guards-open-1',
    sender: 'them',
    time: '08:37',
    text: 'Did you see?',
  },
];

export const CH9_HYUNJUN_GUARDS_FALLBACK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch9-hj-guards-1',
    sender: 'me',
    time: '08:37',
    text: 'What?',
  },
  {
    id: 'ch9-hj-guards-2',
    sender: 'them',
    time: '08:38',
    delayMs: 2800,
    text: "Apparently the police sent guards to watch over the college dorms. They're patrolling all the blocks, especially ours... these guys creep me out.",
  },
  {
    id: 'ch9-hj-guards-3',
    sender: 'me',
    time: '08:38',
    text: 'You should feel safer now.',
  },
  {
    id: 'ch9-hj-guards-4',
    sender: 'them',
    time: '08:39',
    delayMs: 2600,
    text: "Honestly, I feel like I'm being watched all day.",
  },
];

export const CH9_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j9') ?? {
    id: 'j9',
    title: 'Day 09 — Dormitory Watch',
    date: 'Thursday, Oct 29',
    mood: 'Alert',
    body: "Inspector Kang replied to my email this morning after checking the property log from Lee Minhyung's crime scene. The only item found on Minhyung's body was his cell phone, tucked deep inside an inner pocket of his coat—almost as if he knew he was going to be attacked. There was no mention of his Dorm 304 keys or any other belongings on the reports. Kang agreed my concern is valid and confirmed the police are already aware of Moon Hyeonjun's report from yesterday.",
  };

export const CH9_JOURNAL_AFTER_HYUNJUN_GUARDS_ADDENDUM =
  loadJournalAddendumById('ch9_hyunjun_guards') ??
  "Update (08:39): As soon as I closed Kang's email, Hyunjun messaged me on WhatsApp asking if I saw the police guards stationed around the college dorms—especially patrolling our block. Told him he should feel safer now, though he admitted they creep him out and make him feel like he's being watched all day.";

export const CH9_MINSEOK_IG_DM_OPENING: DirectMessageThread['messages'] = [
  {
    id: 'ms-ch9-open-1',
    sender: 'them',
    time: '08:41',
    text: 'Hey Sanghyeok, sorry to bother you again... did you leave the dorm yet?',
  },
  {
    id: 'ms-ch9-open-2',
    sender: 'them',
    time: '08:41',
    text: "If you haven't left yet, could you bring some of Minhyung's clothes for me too?",
  },
];

export const CH9_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-ch9-1',
    sender: 'me',
    time: '08:42',
    text: "I'm still at the dorm getting ready to head out. Why clothes—what happened?",
  },
  {
    id: 'ms-ch9-2',
    sender: 'them',
    time: '08:42',
    delayMs: 3000,
    text: "Minhyung's mom just called me. She said his family can't come pick up his things for now because the city is under quarantine.",
  },
  {
    id: 'ms-ch9-3',
    sender: 'them',
    time: '08:43',
    delayMs: 3600,
    text: "So the police are probably going to sweep in and seize everything before long... and I want to grab his best things before they take it all.",
  },
  {
    id: 'ms-ch9-4',
    sender: 'me',
    time: '08:43',
    text: "Got it... I'll see what I can pack and bring over to campus for you.",
  },
  {
    id: 'ms-ch9-5',
    sender: 'me',
    time: '08:44',
    text: 'Meet me at the Technology Center library, okay?',
  },
  {
    id: 'ms-ch9-6',
    sender: 'them',
    time: '08:44',
    delayMs: 2600,
    text: "Thank you so much, Sanghyeok. I'll head over to the Technology Center library and wait for you there.",
  },
];

export const CH9_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM =
  loadJournalAddendumById('ch9_minseok_dm') ??
  "Update (08:44): Right after talking with Hyunjun, Minseok DMed me on Instagram asking if I'd left Dorm 304 yet and if I could grab some of Minhyung's clothes too—claiming Minhyung's mom called to say his family can't collect his things during the quarantine and worried police will confiscate everything soon. Told him I'll see what I can bring to campus and set our meeting spot at the Technology Center library.";

export const CH9_LIBRARY_RIDE_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch9-library-ride') ?? {
    id: 'narration-ch9-library-ride',
    chapter: 9,
    title: 'Technology Center — The Unlocked Phone',
    location: "GGU Library & Minseok's Neighborhood",
    dateTime: 'Thu, Oct 29 · 12:00',
    summary:
      "At noon, Sanghyeok brings Minhyung's bag to the library, glimpses Jaehyuk leaving a terminal displaying a medical article, and drives Minseok home—where Minseok rushes into a minimarket and leaves his unlocked phone on the passenger seat.",
    beats: [],
  };

export const CH9_LIBRARY_RIDE_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH9_LIBRARY_RIDE_NARRATION_MEMO.beats;

export const CH9_JOURNAL_AFTER_LIBRARY_RIDE_ADDENDUM =
  loadJournalAddendumById('ch9_library_ride') ??
  "Update (12:24): Drove to campus at noon with Minhyung's belongings. Inside the central library, I spotted Jaehyuk hurrying away from a research terminal still displaying a medical article before Minseok called out to me. I handed over Minhyung's bag at the car and agreed to drive Minseok home. On the way, his flat composure struck a nerve—he brushed off Kwanghee's death, called himself dissociated on autopilot, and claimed he trusts me because he's the only survivor who saw the killer face-to-face and knows Kwanghee is dead even without a body. When he ran into a corner minimarket near his place, he left his unlocked phone right on the passenger seat. With Kyu I already have leads, but on Jihoon—caught at McDonald's during the crime window—I have almost nothing. I picked up Minseok's phone and rolled up the windows.";

export const CH9_MINSEOK_RETURN_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch9-minseok-return') ?? {
    id: 'narration-ch9-minseok-return',
    chapter: 9,
    title: 'Outside His Building — One More Chance',
    location: "Outside Minseok's Building",
    dateTime: 'Thu, Oct 29 · 12:34',
    summary:
      "Sanghyeok puts Minseok's phone back seconds before he returns. Outside his building, Minseok drops his detached act—telling Sanghyeok he knows he is investigating, that he only wants revenge for the two people he lost, and giving him one more chance.",
    beats: [],
  };

export const CH9_MINSEOK_RETURN_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH9_MINSEOK_RETURN_NARRATION_MEMO.beats;

export const CH9_JOURNAL_AFTER_MINSEOK_RETURN_ADDENDUM =
  "Update (12:34): I locked Minseok's phone and returned it to the passenger seat right before he got back from the minimarket. When we parked outside his building, he didn't move to leave—he looked straight at me and said he knows I'm investigating everything. He swore he's someone I can trust, that the killer took away two people he loved deeply and scarred him mentally and physically, and that all he wants is revenge and an end to this nightmare. I couldn't risk blowing my cover, so I stayed silent. Before stepping out toward his house, his voice dropped lower than usual: 'I'll give you one more chance.'";

export const CH9_WANGHO_DNA_OPENING: WhatsAppMessage[] = [
  {
    id: 'wh-sh-1',
    sender: 'them',
    text: 'SANGHYEOK I NEED YOU IT JUST CAME OUT',
    time: '14:00',
  },
  {
    id: 'wh-sh-2',
    sender: 'them',
    text: "I'VE BEEN REFRESHING THE CLINIC PORTAL FOR TWO HOURS STRAIGHT",
    time: '14:00',
  },
  {
    id: 'wh-sh-3',
    sender: 'them',
    text: "IT CAME BACK POSITIVE OH MY GOD IT'S POSITIVE",
    time: '14:01',
  },
  {
    id: 'wh-sh-4',
    sender: 'them',
    text: "GEUMJAE IS REALLY MY BROTHER SANGHYEOK HE'S MY BROTHER",
    time: '14:01',
  },
  {
    id: 'wh-sh-5',
    sender: 'them',
    text: "I'm shaking so badly I don't know what to do right now what do I do????",
    time: '14:02',
  },
];

export const CH9_WANGHO_DNA_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'wh-sh-6',
    sender: 'me',
    text: 'Wangho, breathe. Stay calm right now.',
    time: '14:03',
  },
  {
    id: 'wh-sh-7',
    sender: 'me',
    text: "Don't do anything rash, and don't change your routine around him or anyone else.",
    time: '14:04',
  },
  {
    id: 'wh-sh-8',
    sender: 'them',
    text: "What do you mean don't do anything???? He's my damn brother, I need to have a real talk with him—I need to get him out of there",
    time: '14:05',
    delayMs: 3600,
  },
  {
    id: 'wh-sh-9',
    sender: 'me',
    text: 'Listen carefully to what I’m telling you. If Geumjae is your missing brother, his mother is a key piece in all of this.',
    time: '14:07',
  },
  {
    id: 'wh-sh-10',
    sender: 'me',
    text: "She's extremely suspicious. If he was kidnapped or bought illegally, that woman was involved in a serious crime.",
    time: '14:08',
  },
  {
    id: 'wh-sh-11',
    sender: 'me',
    text: 'Be very careful around her. Any hint that you know the truth could put both you and Geumjae in danger.',
    time: '14:09',
  },
  {
    id: 'wh-sh-12',
    sender: 'them',
    text: "I... I understand. I'll be careful, I'm sorry.",
    time: '14:11',
    delayMs: 2800,
  },
  {
    id: 'wh-sh-13',
    sender: 'them',
    text: 'Can you come over to my place right now? Please, I just want to be with you and show you a few things...',
    time: '14:12',
    delayMs: 3400,
  },
  {
    id: 'wh-sh-14',
    sender: 'me',
    text: "Are you sure that's a good idea right now, Wangho?",
    time: '14:14',
  },
  {
    id: 'wh-sh-15',
    sender: 'them',
    text: 'I am, it really helps having you close by right now.',
    time: '14:15',
    delayMs: 2800,
  },
  {
    id: 'wh-sh-16',
    sender: 'me',
    text: "Alright, I'll come over. But I can't stay long because of some things I need to take care of.",
    time: '14:17',
  },
  {
    id: 'wh-sh-17',
    sender: 'them',
    text: "No problem! Just having you come over is already huge. I'll make something while I wait for you, don't take too long!",
    time: '14:18',
    delayMs: 3200,
  },
];

export const CH9_JOURNAL_AFTER_WANGHO_DNA_ADDENDUM =
  "Update (14:18): Back at the dorm at 14:00, Wangho messaged me in complete shock—the DNA test came back positive. Geumjae is really his missing younger brother. I had to talk him down from confronting Geumjae or tipping off the woman raising him; if Geumjae was kidnapped or bought, she's directly tied to a major crime and could put both of them in danger if she realizes Wangho knows. Wangho asked me to come over to his place right away to calm down and show me a few things. I agreed to stop by briefly before heading back to my own investigation.";

export const CH9_NIGHT_JOURNAL_UPDATE_TEXT =
  "Update (22:00 — Wangho's Residence): Han Wangho received the DNA test results. The lab report came back positive for a sibling match with Geumjae. I carried out a detailed visual inspection of the document (letterhead, formatting, signatures, and protocol data): at first glance, no formal irregularities or obvious signs of tampering were detected. The paperwork appears legitimate. Despite the documentary validation, I maintain strong analytical reservations. There is a dissonance in the timeline and broader context that triggers a manipulation alert. I chose not to voice my suspicions for now: the subject (Wangho) is in a state of extreme emotional vulnerability and euphoria. An immediate challenge without solid material evidence would destabilize him. I spent the afternoon at the subject's residence. He showed me personal files, childhood photos, and health records from his original family. During the review of the infant photographic material, I performed a preliminary phenotypic comparison. I found no anatomical correspondence or distinct facial markers between the child in the photos and Geumjae's current bone structure. However, the visual examination was superficial. I need to investigate this further.";



const CALL_LOGS_BY_CHAPTER: { chapter: number; log: CallLogItem }[] = [
  {
    chapter: 5,
    log: {
      id: 'call-log-ch4-missed-chief',
      name: 'Chief Lieutenant',
      subtitle: 'GGPD Precinct',
      number: '+82 10-4402-0100',
      status: 'Missed',
      time: '03:41',
      dateLabel: 'Sunday, Oct 25',
    },
  },
  {
    chapter: 3,
    log: {
      id: 'call-log-ch3-chief',
      name: 'Chief Lieutenant',
      subtitle: 'GGPD Precinct',
      number: '+82 10-4402-0100',
      status: 'Incoming',
      time: '10:18',
      dateLabel: 'Saturday, Oct 24',
      durationLabel: '02:05',
    },
  },
  {
    chapter: 1,
    log: {
      id: 'call-log-ch1-dorm',
      name: 'Dorm 304 (Group)',
      subtitle: 'Dormitory Line',
      number: '+82 10-3304-0000',
      status: 'Outgoing',
      time: '22:14',
      dateLabel: 'Wednesday, Oct 21',
      durationLabel: '01:42',
    },
  },
  {
    chapter: 1,
    log: {
      id: 'call-log-ch1-chief',
      name: 'Chief Lieutenant',
      subtitle: 'GGPD Homicide',
      number: '+82 10-4402-0100',
      status: 'Incoming',
      time: '21:05',
      dateLabel: 'Wednesday, Oct 21',
      durationLabel: '03:18',
    },
  },
];

export function getCallLogsForChapter(chapterId: number): CallLogItem[] {
  return CALL_LOGS_BY_CHAPTER.filter((item) => item.chapter <= chapterId).map(
    (item) => item.log
  );
}

export const INITIAL_DIRECT_MESSAGES: DirectMessageThread[] = [];

export const AVAILABLE_WEATHER_CITIES: WeatherCity[] = [
  {
    id: 'gyeong-gwan',
    name: 'Gyeong-gwan',
    tempC: 11,
    condition: 'Overcast · Fog',
    highC: 16,
    lowC: 8,
    hourly: [
      { time: '04:00', tempC: 11, icon: 'cloud' },
      { time: '05:00', tempC: 10, icon: 'cloud' },
      { time: '06:00', tempC: 10, icon: 'rain' },
      { time: '07:00', tempC: 11, icon: 'rain' },
      { time: '08:00', tempC: 12, icon: 'cloud' },
    ],
  },
  {
    id: 'seoul',
    name: 'Seoul',
    tempC: 13,
    condition: 'Light Rain',
    highC: 17,
    lowC: 10,
    hourly: [
      { time: '04:00', tempC: 13, icon: 'rain' },
      { time: '05:00', tempC: 12, icon: 'rain' },
      { time: '06:00', tempC: 12, icon: 'cloud' },
      { time: '07:00', tempC: 13, icon: 'cloud' },
      { time: '08:00', tempC: 14, icon: 'cloud' },
    ],
  },
  {
    id: 'busan',
    name: 'Busan',
    tempC: 16,
    condition: 'Clear Night',
    highC: 21,
    lowC: 14,
    hourly: [
      { time: '04:00', tempC: 16, icon: 'sun' },
      { time: '05:00', tempC: 16, icon: 'cloud' },
      { time: '06:00', tempC: 17, icon: 'cloud' },
      { time: '07:00', tempC: 18, icon: 'cloud' },
      { time: '08:00', tempC: 19, icon: 'sun' },
    ],
  },
];

// All Character Accounts for X and Instagram (active cast + dorm mate Lee Minhyung)
const BASE_CHARACTER_ACCOUNTS: CharacterAccount[] = [
  {
    id: 'wangho',
    name: 'Wangho',
    xHandle: '@wangho_98',
    igHandle: 'wangho.han',
    bio: '28. Business Administration |',
    followers: '1,420',
    following: '849',
    avatarPalette: ['#4338ca', '#1e1b4b'],
  },
  {
    id: 'kyu',
    name: 'Kyu',
    xHandle: '@kyu_gg',
    igHandle: 'kyuhyukim',
    bio: 'Gyeong-gwan. Nurse',
    followers: '612',
    following: '115',
    avatarPalette: ['#0369a1', '#0f172a'],
  },
  {
    id: 'kwanghee',
    name: 'Kwanghee',
    xHandle: '@kwanghee_live',
    igHandle: 'kwanghee.k',
    bio: 'Don’t take life too seriously.',
    followers: '2,108',
    following: '490',
    avatarPalette: ['#be185d', '#31102f'],
  },
  {
    id: 'minseok',
    name: 'Minseok',
    xHandle: '@minseok_keria',
    igHandle: 'rminseokk',
    bio: 'Trying to keep the house bright.',
    followers: '890',
    following: '230',
    avatarPalette: ['#f59e0b', '#78350f'],
  },
  {
    id: 'jihoon',
    name: 'Jihoon',
    xHandle: '@jihoonjjjj',
    igHandle: 'jihoonjjjj',
    bio: 'Spare me the small talk.',
    followers: '540',
    following: '62',
    avatarPalette: ['#334155', '#09090b'],
  },
  {
    id: 'wooje',
    name: 'Wooje',
    xHandle: '@wooje_z',
    igHandle: 'wooje.days',
    bio: 'Things can be simple.',
    followers: '418',
    following: '95',
    avatarPalette: ['#6d28d9', '#2e1065'],
  },
  {
    id: 'jaehyuk',
    name: 'Jaehyuk',
    xHandle: '@lhj89786',
    igHandle: 'ljh68678',
    bio: 'Mind.',
    followers: '1,945',
    following: '140',
    avatarPalette: ['#047857', '#022c22'],
  },
  {
    id: 'mingyu',
    name: 'Mingyu',
    xHandle: '@jmingyu_fm',
    igHandle: 'lastfmrobbott',
    bio: 'Carry on my waywward son.',
    followers: '376',
    following: '211',
    avatarPalette: ['#4f46e5', '#172554'],
  },
  {
    id: 'siwoo',
    name: 'Siwoo',
    xHandle: '@sihaos',
    igHandle: 'siwoo.afterhours',
    bio: 'IDC',
    followers: '1,632',
    following: '520',
    avatarPalette: ['#dc2626', '#450a0a'],
  },
  {
    id: 'suhwan',
    name: 'Suhwan',
    xHandle: '@suhwan_gg',
    igHandle: 'suhwan.p',
    bio: '!',
    followers: '485',
    following: '132',
    avatarPalette: ['#0284c7', '#082f49'],
  },
  {
    id: 'sanghyeok',
    name: 'Lee Sanghyeok',
    xHandle: '@sanghyeok_lee',
    igHandle: 'lee.sanghyeok',
    bio: 'hi :)',
    followers: '94',
    following: '38',
    avatarPalette: ['#27272a', '#09090b'],
  },
  {
    id: 'hyunjun',
    name: 'Hyunjun',
    xHandle: '@hyunjunchoi',
    igHandle: 'hyunjun.c00',
    bio: 'Computer Science',
    followers: '204',
    following: '108',
    avatarPalette: ['#475569', '#0f172a'],
  },
  {
    id: 'moon',
    name: 'Moon',
    xHandle: '@moon_watch',
    igHandle: 'moon.002',
    bio: 'Pay attention...',
    followers: '3120',
    following: '1490',
    avatarPalette: ['#b45309', '#451a03'],
  },
  {
    id: 'minhyung',
    name: 'Lee Minhyung',
    xHandle: '@minhyung01',
    igHandle: 'minhyung.lee',
    bio: 'Film. Youtube @leemhfilm',
    followers: '2300',
    following: '1930',
    avatarPalette: ['#2563eb', '#1e3a8a'],
  },
  {
    id: 'dohyeon',
    name: 'Dohyeon',
    xHandle: '@dohyeon_v',
    igHandle: 'dohyeon.vip',
    bio: 'Economics & International Trade',
    followers: '2,840',
    following: '900',
    avatarPalette: ['#7c3aed', '#1e1b4b'],
  },
  {
    id: 'geumjae',
    name: 'Geumjae',
    xHandle: '@geumjae_18',
    igHandle: 'sgeumjaenew',
    bio: '20',
    followers: '158',
    following: '92',
    avatarPalette: ['#0d9488', '#042f2e'],
  },
  {
    id: 'kiin',
    name: 'Kiin',
    xHandle: '@kiin_press',
    igHandle: 'kiin.investigates',
    bio: 'Investigative Reporter.',
    followers: '8,910',
    following: '612',
    avatarPalette: ['#b91c1c', '#18181b'],
  },
  {
    id: 'soyeon',
    name: 'Kang Soyeon',
    xHandle: '@soyeon_art',
    igHandle: 'soyeon.canvas',
    bio: 'Gyeong-gwan Univ Fine Arts ’23 · ',
    followers: '742',
    following: '286',
    avatarPalette: ['#d97706', '#451a03'],
  },
  {
    id: 'mina',
    name: 'Song Mina',
    xHandle: '@mina_arch',
    igHandle: 'mina.arch',
    bio: 'Architecture Sophomore ·',
    followers: '518',
    following: '240',
    avatarPalette: ['#0284c7', '#0f172a'],
  },
  {
    id: 'chaewon',
    name: 'Baek Chaewon',
    xHandle: '@chaewon_film',
    igHandle: 'chaewon.35mm',
    bio: 'Media & Film Junior · Shooting campus life on 35mm.',
    followers: '1,124',
    following: '312',
    avatarPalette: ['#be123c', '#3b0764'],
  },
  {
    id: 'yuna',
    name: 'Park Yuna',
    xHandle: '@yuna_biz',
    igHandle: 'yuna.ggu',
    bio: 'Surviving midterms.',
    followers: '389',
    following: '295',
    avatarPalette: ['#059669', '#064e3b'],
  },
  {
    id: 'seoyun',
    name: 'Han Seoyun',
    xHandle: '@seoyun_photo',
    igHandle: 'seoyun.film',
    bio: 'Photography Senior',
    followers: '964',
    following: '218',
    avatarPalette: ['#b91c1c', '#450a0a'],
  },
  {
    id: 'eunji',
    name: 'Choi Eunji',
    xHandle: '@eunji_nur',
    igHandle: 'eunji.care',
    bio: 'GGU Nursing ’24 · Student Council Safety Liaison',
    followers: '648',
    following: '304',
    avatarPalette: ['#0ea5e9', '#1e3a8a'],
  },
  {
    id: 'jinseong',
    name: 'Park Jinseong',
    xHandle: '@jinseong_p',
    igHandle: 'jinseong.p',
    bio: '28',
    followers: '214',
    following: '87',
    avatarPalette: ['#18181b', '#3f3f46'],
  },
  {
    id: 'twinskulls',
    name: 'TwinSkulls Crime',
    xHandle: '@TwinSkullsLive',
    igHandle: 'twinskulls.live',
    bio: 'Two hosts, zero filters. Breaking cold cases, live trials & leaked crime tea on YouTube 🎙️💀 Business: twinskullsmedia@gmail.com',
    followers: '684.5K',
    following: '312',
    verified: true,
    avatarPalette: ['#ea580c', '#09090b'],
  },
];

export const CHARACTER_ACCOUNTS: CharacterAccount[] = BASE_CHARACTER_ACCOUNTS.map(
  (acc) => ({
    ...acc,
    avatarUrl: SOCIAL_MEDIA_AVATARS[acc.id],
  })
);

export const INITIAL_TWEETS: SocialPost[] = loadProfileXPosts(CHARACTER_ACCOUNTS);

export const INITIAL_IG_POSTS: IgPost[] = loadProfileIgPosts(CHARACTER_ACCOUNTS);

export const INITIAL_ALARMS: AlarmItem[] = [
  { id: 'a1', time: '06:25', label: 'Watch dorm morning routines', enabled: true },
  { id: 'a2', time: '22:00', label: 'Dorm main gate lock check', enabled: true },
  { id: 'a3', time: '23:15', label: 'Hallway perimeter check', enabled: true },
];

export const MINSEOK_PHONE_CHATS: WhatsAppChat[] = [
  {
    id: 'minseok-jihoon',
    name: 'Jihoon',
    subtitle: 'Online',
    number: '+82 10-7712-4091',
    avatarUrl: SOCIAL_MEDIA_AVATARS.jihoon,
    lastTime: 'Wed · 00:16',
    unread: 0,
    messages: [
      {
        id: 'ms-jh-1',
        sender: 'me',
        text: "Kyu is being super cold to me... He barely even looks at my face when we cross paths in the kitchen.",
        time: 'Tuesday, 23:15',
        read: true,
      },
      {
        id: 'ms-jh-2',
        sender: 'them',
        text: "I noticed, Min... Kyu has been really closed off. Just give him some time, the fight with Kwanghee really messed with his head.",
        time: 'Tuesday, 23:18',
      },
      {
        id: 'ms-jh-3',
        sender: 'me',
        text: "It just really hurts, you know? We've been close friends for so long. He's being totally unreasonable with me, acting like I'm covering everything up.",
        time: 'Tuesday, 23:20',
        read: true,
      },
      {
        id: 'ms-jh-4',
        sender: 'them',
        text: "I know what happened to you on Sunday night wasn't okay. I'm not going to force you to talk about anything.",
        time: 'Tuesday, 23:22',
      },
      {
        id: 'ms-jh-5',
        sender: 'me',
        text: "what did you and Suhwan end up doing that night?",
        time: 'Tuesday, 23:25',
        read: true,
      },
      {
        id: 'ms-jh-6',
        sender: 'them',
        text: "I went after Jaehyuk to check if he was okay. But only Suhwan was there and he didn't know anything",
        time: 'Tuesday, 23:28',
      },
      {
        id: 'ms-jh-7',
        sender: 'them',
        text: "We figured Jaehyuk might be over at Mingyu's place on campus. Since we were starving, we stopped by McDonald's first.",
        time: 'Tuesday, 23:31',
      },
      {
        id: 'ms-jh-8',
        sender: 'them',
        text: "We headed to Mingyu's apartment on campus, it was already almost one in the morning. All the lights were out, which is weird for Mingyu and Siwoo. Nobody answered.",
        time: 'Tuesday, 23:35',
      },
      {
        id: 'ms-jh-9',
        sender: 'me',
        text: 'And then? Did you guys leave?',
        time: 'Tuesday, 23:37',
        read: true,
      },
      {
        id: 'ms-jh-10',
        sender: 'them',
        text: "We were just about to leave when Mingyu showed up coming up the stairs. He didn't have anything on him, just his phone, and said he'd been rehearsing for his recital.",
        time: 'Tuesday, 23:40',
      },
      {
        id: 'ms-jh-11',
        sender: 'them',
        text: "We stood outside processing all of that. Not even ten minutes later, Siwoo showed up carrying a backpack. He walked straight in, acting cocky as hell, and locked himself in his bedroom without saying a word to us.",
        time: 'Tuesday, 23:45',
      },
      {
        id: 'ms-jh-12',
        sender: 'them',
        text: "We ended up crashing there with Mingyu until early morning. Just before dawn, we went back home to avoid another argument with Suhwan's grandma. Though I think Siwoo went back out again later while the three of us were asleep.",
        time: 'Tuesday, 23:55',
      },
      {
        id: 'ms-jh-13',
        sender: 'me',
        text: 'And what about Jaehyuk? Did he show up?',
        time: 'Wednesday, 00:02',
        read: true,
      },
      {
        id: 'ms-jh-14',
        sender: 'them',
        text: "By the time we got back he was already home sleeping. Later, before heading out to work, I asked him where he'd been.",
        time: 'Wednesday, 00:03',
      },
      {
        id: 'ms-jh-15',
        sender: 'them',
        text: "He let slip that he was at someone's house... it must've been Dohyeon's place.",
        time: 'Wednesday, 00:04',
      },
      {
        id: 'ms-jh-16',
        sender: 'me',
        text: "That's so weird...",
        time: 'Wednesday, 00:05',
        read: true,
      },
      {
        id: 'ms-jh-17',
        sender: 'them',
        text: 'Anyway, where are you right now?',
        time: 'Wednesday, 00:08',
      },
      {
        id: 'ms-jh-18',
        sender: 'me',
        text: "I'm staying at Wooje's place, it was the only spot I had to sleep.",
        time: 'Wednesday, 00:12',
        read: true,
      },
      {
        id: 'ms-jh-19',
        sender: 'them',
        text: "Okay, stay put there and try to get some sleep. Text me tomorrow before you come back to the house.",
        time: 'Wednesday, 00:16',
      },
    ],
  },
  {
    id: 'minseok-kyu',
    name: 'Kyu',
    subtitle: 'Last seen today 01:02 PM',
    number: '+82 10-9140-8821',
    avatarUrl: SOCIAL_MEDIA_AVATARS.kyu,
    lastTime: 'Mon · 23:52',
    unread: 1,
    messages: [
      {
        id: 'ms-kyu-1',
        sender: 'them',
        text: "Where are you? Don't tell me you actually walked out after Kwanghee tonight.",
        time: 'Monday, 04:00',
      },
      {
        id: 'ms-kyu-2',
        sender: 'them',
        text: 'Minseok. Pick up your phone. Your things are still sitting by the door.',
        time: 'Monday, 09:15',
      },
      {
        id: 'ms-kyu-3',
        sender: 'them',
        text: "If you're going to keep defending him and hiding what went on here, stop pretending everything's normal.",
        time: 'Monday, 13:42',
      },
      {
        id: 'ms-kyu-4',
        sender: 'them',
        text: "I walked past campus and saw people from Dorm 304 saying you were over there. Why didn't you just come home?",
        time: 'Monday, 17:18',
      },
      {
        id: 'ms-kyu-5',
        sender: 'them',
        text: "Jihoon said you haven't even touched your bag. I'm pulling double hospital shifts all week—I don't have time to keep chasing you.",
        time: 'Monday, 20:05',
      },
      {
        id: 'ms-kyu-6',
        sender: 'them',
        text: 'Forget it. Whenever you finally decide to stop lying about Sunday night, leave your spare key on the counter.',
        time: 'Monday, 23:52',
      },
    ],
  },
  {
    id: 'minseok-wooje',
    name: 'Wooje',
    subtitle: 'Online',
    number: '+82 10-5504-3912',
    avatarUrl: SOCIAL_MEDIA_AVATARS.wooje,
    lastTime: 'Thu · 09:10',
    unread: 0,
    messages: [
      {
        id: 'ms-wj-1',
        sender: 'me',
        text: 'hey wooje... are you awake? can I sleep on your couch tonight',
        time: 'Tuesday, 13:09',
        read: true,
      },
      {
        id: 'ms-wj-2',
        sender: 'them',
        text: "yeah of course hyung!! door's unlocked, come straight up",
        time: 'Tuesday, 13:29',
      },
      {
        id: 'ms-wj-3',
        sender: 'them',
        text: "are you okay?",
        time: 'Tuesday, 13:30',
      },
      {
        id: 'ms-wj-4',
        sender: 'me',
        text: "i'm okay, just exhausted. thank you seriously",
        time: 'Tuesday, 13:35',
        read: true,
      },
      {
        id: 'ms-wj-5',
        sender: 'them',
        text: 'left an extra hoodie & water bottle on the table for you. grab some sleep, we can queue aram tomorrow if you want',
        time: 'Tuesday, 13:54',
      },
    ],
  },
  {
    id: 'minseok-hyunjun',
    name: 'Hyunjun',
    subtitle: 'Last seen today 11:23 AM',
    number: '+82 10-8812-3041',
    avatarUrl: SOCIAL_MEDIA_AVATARS.hyunjun,
    lastTime: 'Wed · 14:20',
    unread: 0,
    messages: [
      {
        id: 'ms-hj-1',
        sender: 'them',
        text: 'Minseok, were have you been?',
        time: 'Tuesday, 18:10',
      },
      {
        id: 'ms-hj-2',
        sender: 'me',
        text: "I'm staying at a friend's place for a bit. Thanks for checking in.",
        time: 'Tuesday, 18:45',
        read: true,
      },
      {
        id: 'ms-hj-3',
        sender: 'them',
        text: "Wait—did you see TwinSkulls? Be careful out there today, seriously.",
        time: 'Wednesday, 14:20',
      },
    ],
  },
  {
    id: 'minseok-moon',
    name: 'Moon',
    subtitle: 'Last seen today 01:23 PM',
    number: '+82 10-6321-3042',
    avatarUrl: SOCIAL_MEDIA_AVATARS.moon,
    lastTime: 'Wed · 17:00',
    unread: 0,
    messages: [
      {
        id: 'ms-mn-1',
        sender: 'them',
        text: "Hey Minseok, some of Minhyung's spare textbooks and jacket are still in our room if you want them.",
        time: 'Wednesday, 16:35',
      },
      {
        id: 'ms-mn-2',
        sender: 'me',
        text: "Thanks Moon.",
        time: 'Wednesday, 16:40',
        read: true,
      },
      {
        id: 'ms-mn-3',
        sender: 'me',
        text: "I'll ask Sanghyeok to bring the rest of his stuff over too, since he's already grabbing things from there.",
        time: 'Wednesday, 16:42',
        read: true,
      },
      {
        id: 'ms-mn-4',
        sender: 'them',
        text: "Honestly, it still hasn't really sunk in that Minhyung's gone. He was such a good friend to both of us.",
        time: 'Wednesday, 16:45',
      },
      {
        id: 'ms-mn-5',
        sender: 'me',
        text: "Yeah... same here. It doesn't feel real at all.",
        time: 'Wednesday, 16:47',
        read: true,
      },
      {
        id: 'ms-mn-6',
        sender: 'them',
        text: "Anyway, be careful with that Sanghyeok guy. He's kind of weird.",
        time: 'Wednesday, 16:50',
      },
      {
        id: 'ms-mn-7',
        sender: 'me',
        text: "Weird how? Why do you say that?",
        time: 'Wednesday, 16:52',
        read: true,
      },
      {
        id: 'ms-mn-8',
        sender: 'them',
        text: "He's way too quiet and always acts like he's hiding something. Plus, he moves and reacts completely different from everyone else around here.",
        time: 'Wednesday, 16:55',
      },
      {
        id: 'ms-mn-9',
        sender: 'me',
        text: "I think he's just quieter than most people. That's pretty normal.",
        time: 'Wednesday, 16:57',
        read: true,
      },
      {
        id: 'ms-mn-10',
        sender: 'them',
        text: "I don't know... it still feels weird to me. But with everything going on, everyone's a suspect anyway.",
        time: 'Wednesday, 17:00',
      },
    ],
  },
  {
    id: 'minseok-kwanghee',
    name: 'Kwanghee',
    subtitle: 'Offline',
    number: '+82 10-3902-7745',
    avatarUrl: SOCIAL_MEDIA_AVATARS.kwanghee,
    lastTime: 'Tue · 15:12',
    unread: 0,
    messages: [
      {
        id: 'ms-kh-1',
        sender: 'them',
        text: 'bro 💀 ',
        time: 'Sunday, 18:20',
      },
      {
        id: 'ms-kh-2',
        sender: 'me',
        text: 'wtf happened hyung',
        time: 'Sunday, 18:24',
        read: true,
      },
      {
        id: 'ms-kh-3',
        sender: 'them',
        text: 'im sorry',
        time: 'Sunday, 21:14',
      },
      {
        id: 'ms-kh-4',
        sender: 'them',
        text: "I was seeing Jaehyuk too...",
        time: 'Sunday, 21:16',
      },
      {
        id: 'ms-kh-5',
        sender: 'me',
        text: "omg how could you do that?? you and Kyu JUST got back together?? why??",
        time: 'Sunday, 21:18',
        read: true,
      },
      {
        id: 'ms-kh-6',
        sender: 'them',
        text: "it's complicated to explain like this... I know I messed up big time, I'm gonna try to fix it",
        time: 'Sunday, 21:21',
      },
      {
        id: 'ms-kh-7',
        sender: 'me',
        text: "honestly this makes me really sad... how could you betray Kyu like that",
        time: 'Sunday, 21:23',
        read: true,
      },
      {
        id: 'ms-kh-8',
        sender: 'them',
        text: "I'm an idiot, I know I messed up, I own that. it's gonna be okay though, don't worry about it",
        time: 'Sunday, 21:25',
      },
       {
        id: 'ms-kh-9',
        sender: 'me',
        text: "anyway, he said you need to pick your things and leave.",
        time: 'Sunday, 21:23',
        read: true,
      },
      {
        id: 'ms-kh-10',
        sender: 'them',
        text: "ok",
        time: 'Sunday, 21:25',
      },
      {
        id: 'ms-kh-11',
        sender: 'me',
        text: "tell me you're alive",
        time: 'Tuesday, 15:12',
        read: false,
      },
      {
        id: 'ms-kh-12',
        sender: 'me',
        text: "i still have hope",
        time: 'Tuesday, 15:12',
        read: false,
      },
      {
        id: 'ms-kh-13',
        sender: 'me',
        text: "i forgive you for what you did, just tell me you're alive please, i won't come after you just give me a sign",
        time: 'Tuesday, 15:13',
        read: false,
      },
      
    ],
  },
  {
    id: 'minseok-suhwan',
    name: 'Suhwan',
    subtitle: 'Online',
    number: '+82 10-4489-1120',
    avatarUrl: SOCIAL_MEDIA_AVATARS.suhwan,
    lastTime: 'Tue · 20:28',
    unread: 0,
    messages: [
      {
        id: 'ms-sh-1',
        sender: 'me',
        text: 'hey Suhwan, are you ok?',
        time: 'Tuesday, 19:40',
        read: true,
      },
      {
        id: 'ms-sh-2',
        sender: 'them',
        text: "Yeah, why?",
        time: 'Tuesday, 20:08',
      },
      {
        id: 'ms-sh-3',
        sender: 'me',
        text: "I saw your tweets earlier...",
        time: 'Tuesday, 20:05',
        read: true,
      },
      {
        id: 'ms-sh-4',
        sender: 'them',
        text: "it's fine, don't worry about it",
        time: 'Tuesday, 20:08',
      },
      {
        id: 'ms-sh-5',
        sender: 'me',
        text: "you can ask me if you need anything, seriously",
        time: 'Tuesday, 20:09',
        read: true,
      },
      {
        id: 'ms-sh-6',
        sender: 'them',
        text: "its ok",
        time: 'Tuesday, 20:11',
      },
      {
        id: 'ms-sh-7',
        sender: 'me',
        text: "Wooje was actually talking about you earlier",
        time: 'Tuesday, 20:13',
        read: true,
      },
      {
        id: 'ms-sh-8',
        sender: 'them',
        text: "wait seriously? what?",
        time: 'Tuesday, 20:15',
      },
      {
        id: 'ms-sh-9',
        sender: 'me',
        text: "nothing crazy, just that you're really cool and he wanted to get closer to you",
        time: 'Tuesday, 20:17',
        read: true,
      },
      {
        id: 'ms-sh-10',
        sender: 'them',
        text: "I wanted to get to know him better too but rn is a terrible time",
        time: 'Tuesday, 20:20',
      },
      {
        id: 'ms-sh-11',
        sender: 'me',
        text: "I get that, but he still wants to see you, even if it's just going to the movies or something",
        time: 'Tuesday, 20:22',
        read: true,
      },
      {
        id: 'ms-sh-12',
        sender: 'them',
        text: "I'll think about it",
        time: 'Tuesday, 20:24',
      },
      {
        id: 'ms-sh-13',
        sender: 'me',
        text: "ok",
        time: 'Tuesday, 20:24',
      },
      {
        id: 'ms-sh-14',
        sender: 'me',
        text: "Wooje is a little clingy sometimes, so don't be mean to him",
        time: 'Tuesday, 20:26',
        read: true,
      },
      {
        id: 'ms-sh-15',
        sender: 'them',
        text: "don't worry hyung",
        time: 'Tuesday, 20:28',
      },
    ],
  },
  {
    id: 'minseok-minhyung',
    name: 'Lee Minhyung',
    subtitle: 'Classmate',
    number: '+82 10-4402-0188',
    avatarUrl: SOCIAL_MEDIA_AVATARS.minhyung,
    lastTime: 'Sat · 10:22',
    unread: 0,
    messages: [
      {
        id: 'ms-mh-1',
        sender: 'them',
        text: 'yo minseok bring your laptop to study room B after lecture, i finally cut the ending scene',
        time: 'Friday, 11:45',
      },
      {
        id: 'ms-mh-2',
        sender: 'me',
        text: "RUNNING RIGHT NOW!! don't start without me!!",
        time: 'Friday, 11:47',
        read: true,
      },
      {
        id: 'ms-mh-3',
        sender: 'them',
        text: "bringing the spare mic tomorrow too so don't stress about the presentation audio",
        time: 'Friday, 15:30',
      },
      {
        id: 'ms-mh-4',
        sender: 'me',
        text: "Minhyung tell me that news alert isn't real",
        time: 'Saturday, 10:20',
        read: false,
      },
      {
        id: 'ms-mh-5',
        sender: 'me',
        text: 'Pick up please',
        time: 'Saturday, 10:22',
        read: false,
      },
    ],
  },
];

export const MINSEOK_PHONE_NOTES: NoteItem[] = [
  {
    id: 'ms-note-1',
    title: 'shopping list',
    body: '- Milk + iced coffee cans\n- Cough drops\n- Bandages & bottled water\n- Extra phone charger cable\n- shampoo extra\n- candy bar to suhwan\n-',
    updatedAt: 'Today, 11:50',
  },
  {
    id: 'ms-note-2',
    title: 'want to play',
    body: '- Minesweeper (hard)\n- that stupid rhythm game on mute',
    updatedAt: 'Yesterday, 22:14',
  },
  {
    id: 'ms-note-4',
    title: '...',
    body: 'quiet hallways and late lights,\nkeeping every word inside.\nif the night gets way too cold,\nstill i’m here until you hold.',
    updatedAt: 'Sunday, 01:42',
  },
];

export const MINSEOK_GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: 'ms-photo-1',
    title: '',
    date: 'Oct 28 · 21:14',
    location: '',
    palette: ['#f5ebe0', '#e3d5ca', '#d5bdaf'],
    dataUrl: resolveAssetUrl(
      '/assets/aistudio/e56493ca2058be56006468988bba7aa0_2087155f.jpg'
    ),
    favorite: true,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-2',
    title: '',
    date: 'Oct 27 · 19:40',
    location: '',
    palette: ['#cbd5e1', '#94a3b8', '#475569'],
    dataUrl: resolveAssetUrl(
      '/assets/aistudio/4b305bbba9ba2151b0e68931d2303492_9f35d319.jpg'
    ),
    favorite: true,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-3',
    title: '',
    date: 'Oct 26 · 15:22',
    location: '',
    palette: ['#7f1d1d', '#991b1b', '#1f2937'],
    dataUrl: resolveAssetUrl(
      '/assets/aistudio/f929a65eb338cf7bc317cc33ded6b0d7_a3eb6b58.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-4',
    title: '',
    date: 'Oct 25 · 14:10',
    location: '',
    palette: ['#78350f', '#92400e', '#d6d3d1'],
    dataUrl: resolveAssetUrl(
      '/assets/aistudio/9ac0b778907103c0afe4df6f5aba9ebb_e8cb718c.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-5',
    title: '',
    date: 'Oct 24 · 22:05',
    location: '',
    palette: ['#44403c', '#78716c', '#d6d3d1'],
    dataUrl: resolveAssetUrl(
      '/assets/aistudio/07729bac696f9bd979762f151ed8b653_33a1a0a5.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-6',
    title: '',
    date: 'Oct 24 · 20:18',
    location: '',
    palette: ['#18181b', '#27272a', '#ea580c'],
    dataUrl: resolveAssetUrl(
      '/assets/aistudio/e30c2fcfe5a4a21fd9f47ec82c7582d0_a0d77d67.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-7',
    title: '',
    date: 'Oct 23 · 15:45',
    location: '',
    palette: ['#3f6212', '#78350f', '#a8a29e'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_e56e31dc.png'),
    favorite: true,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-8',
    title: '',
    date: 'Oct 23 · 17:10',
    location: '',
    palette: ['#b45309', '#d97706', '#a8a29e'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_2e5740ba.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-9',
    title: '',
    date: 'Oct 22 · 17:55',
    location: '',
    palette: ['#365314', '#57534e', '#d6d3d1'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_b5cbfff4.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-10',
    title: '',
    date: 'Oct 21 · 23:40',
    location: '',
    palette: ['#be123c', '#fda4af', '#f5f5f4'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_90f10aa1.png'),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-11',
    title: '',
    date: 'Oct 20 · 13:20',
    location: '',
    palette: ['#991b1b', '#d97706', '#e7e5e4'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_18b40cbf.png'),
    favorite: true,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-12',
    title: '',
    date: 'Oct 20 · 13:24',
    location: '',
    palette: ['#57534e', '#a8a29e', '#fef3c7'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_e32903d9.png'),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-13',
    title: '',
    date: 'Oct 19 · 16:05',
    location: '',
    palette: ['#0f172a', '#475569', '#bae6fd'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_2f71bb48.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-14',
    title: '',
    date: 'Oct 18 · 11:30',
    location: '',
    palette: ['#334155', '#94a3b8', '#e2e8f0'],
    dataUrl: resolveAssetUrl('/assets/aistudio/image_34e6aa77.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
];

export const MINSEOK_CALL_LOGS: CallLogItem[] = [
  {
    id: 'ms-call-1',
    name: 'Kyu',
    number: '+82 10-9140-8821',
    status: 'Missed',
    time: '09:14',
    dateLabel: 'Monday',
  },
  {
    id: 'ms-call-2',
    name: 'Wooje',
    number: '+82 10-5504-3912',
    status: 'Outgoing',
    time: '00:08',
    dateLabel: 'Wednesday',
    durationLabel: '2m 14s',
  },
  {
    id: 'ms-call-3',
    name: 'Kwanghee',
    number: '+82 10-3902-7745',
    status: 'Outgoing',
    time: '15:10',
    dateLabel: 'Tuesday',
    durationLabel: 'No answer',
  },
  {
    id: 'ms-call-4',
    name: 'Jihoon',
    number: '+82 10-7712-4091',
    status: 'Incoming',
    time: '23:12',
    dateLabel: 'Tuesday',
    durationLabel: '1m 48s',
  },
];
