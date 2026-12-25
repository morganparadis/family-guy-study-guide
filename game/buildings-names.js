// What every place is called in the show, and what its sign says. Tags, the map, and the signs all read from here.
export const NAMES = {
  clam: 'The Drunken Clam', burger: 'McBurgertown', pharmacy: "Goldman's Pharmacy", brewery: 'Pawtucket Brewery', toy: 'Happy-Go-Lucky Toy Factory', news: 'Quahog 5 News', school: 'Adam West High School',
  preschool: 'Little Clam Pre-School', hospital: 'Quahog Hospital', market: "Stop 'N Shop", mall: 'Quahog Mall', church: 'Saint Susan Saint James Church', bowling: 'The Bowling Alley', theater: 'Quahog Cinema', ballpark: 'Quahog Stadium',
  police: 'Quahog Police Station', court: 'Quahog Courthouse', cityhall: 'Quahog City Hall', library: 'Quahog Public Library', museum: 'Quahog Museum of Science', mansion: 'Pewterschmidt Mansion', zoo: 'Quahog Zoo', park: 'The Park',
  airport: 'Quahog Airport', cemetery: 'Quahog Cemetery', harbor: 'Quahog Harbor', superstore: 'Superstore USA', pets: 'Quahog Pets', therapy: 'Quahog Child Psychology Center', records: 'Dead Format Records', coffee: 'Hot & Muggy',
  rink: 'The Skating Rink', golf: 'Barrington Country Club', cheesie: "Cheesie Charlie's", funland: "Bob's Funland", minimart: 'Quahog Mini-Mart', fuzzy: 'The Fuzzy Clam', fire: 'Quahog Fire Station No. 5', retire: 'Quahog Retirement Home',
};
const luma = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .55 + (n & 255) * .15) / 255; };
export const FONT = '"Lilita One", "Arial Black", Impact, sans-serif';
// One 512 x 128 board at (x, y): one line of lettering, or two when the text has a line break in it.
export const paintBoard = (g, x, y, text, bg, ink) => {
  const rows = text.split('\n'), dark = luma(bg) < .6; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.fillStyle = '#111'; g.fillRect(x, y, 512, 128); g.fillStyle = bg; g.fillRect(x + 9, y + 9, 494, 110); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x + 9, y + 9, 494, 26); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x + 9, y + 96, 494, 23);
  rows.forEach((t, i) => { let px = rows.length > 1 ? 56 : 96; g.font = `${px}px ${FONT}`; const wd = g.measureText(t).width; if (wd > 460) { px = px * 460 / wd; g.font = `${px}px ${FONT}`; }
    g.save(); g.translate(x + 256, y + (rows.length > 1 ? 40 + i * 52 : 68)); if (wd < 330) g.scale(Math.min(1.35, 400 / wd), 1);
    if (dark) { g.strokeStyle = '#111'; g.lineWidth = px * .16; g.strokeText(t, 0, 0); } g.fillStyle = ink || (dark ? '#ffffff' : '#16161d'); g.fillText(t, 0, 0); g.restore(); });
};
