// 5 collections × 17 roots × 10 endings = 850 distinct nicknames.
const NICK_STYLES = {
 dark: {label:'Тёмный',icon:'☾',roots:['Shadow','Night','Raven','Ghost','Silent','Grim','Obsidian','Phantom','Dusk','Wraith','Hollow','Ashen','Midnight','Onyx','Specter','Gloom','Shade'], ends:['Vex','Fang','Veil','Reaper','Claw','Haze','Blade','Moth','Hex','Wing']},
 cyber: {label:'Кибер',icon:'⌘',roots:['Neon','Cyber','Pixel','Glitch','Crypto','Binary','Chrome','Circuit','Data','Static','Laser','Mecha','Vector','Turbo','Nano','Flux','Voltage'], ends:['Byte','Core','Link','Sync','Pulse','Zero','Grid','Hack','Shift','Ware']},
 space: {label:'Космос',icon:'✧',roots:['Nova','Lunar','Solar','Astro','Cosmo','Orbit','Comet','Nebula','Stellar','Quasar','Eclipse','Aurora','Zenith','Pulsar','Meteor','Galactic','Solstice'], ends:['Drift','Ray','Dust','Halo','Trail','Flare','Echo','Voyager','Arc','Wave']},
 fantasy: {label:'Фэнтези',icon:'♜',roots:['Rune','Ember','Frost','Mystic','Dragon','Elven','Arcane','Willow','Crystal','Ivory','Cinder','Thorn','Elder','Silver','Iron','Fable','Briar'], ends:['Warden','Song','Forge','Heart','Vale','Bloom','Crown','Spell','Keep','Oath']},
 minimal: {label:'Минимал',icon:'◈',roots:['Aero','Kiro','Zeno','Lumi','Velo','Riko','Miro','Nexo','Axo','Kayo','Sora','Yuki','Eiko','Oro','Lio','Vio','Taro'], ends:['n','x','ra','lo','vi','ko','zen','mi','ta','ru']},
};
const NICKS = Object.entries(NICK_STYLES).flatMap(([style,v])=>v.roots.flatMap(root=>v.ends.map(end=>({name:root+end,style}))));
