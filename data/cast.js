// Cast photos are freely licensed, from Wikimedia Commons. Keep the credit with each photo.
// [name, file, roles, note, photographer, license, license link, source page]
const C = 'https://commons.wikimedia.org/wiki/File:', L = 'https://creativecommons.org/licenses/';
const CAST = [
  ['Seth MacFarlane', 'seth-macfarlane', ['Peter', 'Stewie', 'Brian', 'Quagmire'], 'He created the show.', 'Kevin Paul', 'CC BY 4.0', L + 'by/4.0/', C + 'Seth_MacFarlane_-_NBTVF_2026-3_(cropped).jpg'],
  ['Alex Borstein', 'alex-borstein', ['Lois', 'Tricia Takanawa', 'Loretta', 'Babs'], '', 'Gage Skidmore, edited by Begoon', 'CC BY-SA 3.0', L + 'by-sa/3.0/', C + 'Alex_Borstein_by_Gage_Skidmore_4_(retouched).jpg'],
  ['Seth Green', 'seth-green', ['Chris'], '', 'Kevin Paul', 'CC BY 4.0', L + 'by/4.0/', C + 'Seth_Green_at_San_Diego_Comic_Con_2026-3_(cropped).jpg'],
  ['Mila Kunis', 'mila-kunis', ['Meg'], 'Since season 2.', 'Max Surprenant', 'CC BY 4.0', L + 'by/4.0/', C + 'Mila_Kunis_TIFF_2025_(cropped).jpg'],
  ['Lacey Chabert', 'lacey-chabert', ['Meg'], 'In season 1.', 'Movieguide', 'CC BY-SA 2.0', L + 'by-sa/2.0/', C + 'Lacey_Chabert_190208_(cropped)_(cropped).jpg'],
  ['Mike Henry', 'mike-henry', ['Cleveland', 'Herbert', 'Bruce', 'Consuela'], 'Arif Zahir has since taken over as Cleveland.', 'Brian Doherty', 'CC BY 4.0', L + 'by/4.0/', C + 'Mike_Henry_official_portrait,_2026.jpg'],
  ['Patrick Warburton', 'patrick-warburton', ['Joe'], '', 'John Manard', 'CC BY-SA 4.0', L + 'by-sa/4.0/', C + 'Patrick_Warburton_GalaxyCon_Columbus_12-5-2026_0208.jpg'],
  ['Jennifer Tilly', 'jennifer-tilly', ['Bonnie'], '', 'Colleen Sturtevant', 'CC BY-SA 4.0', L + 'by-sa/4.0/', C + 'Jennifer_Tilly.jpg'],
  ['Adam West', 'adam-west', ['Mayor Adam West'], 'He voiced the role until his death in 2017. Photo from 1961.', 'NBC Television', 'Public domain', '', C + 'Adam_West_1961.JPG'],
  ['Sam Elliott', 'sam-elliott', ['Wild West'], '', 'David', 'CC BY 2.0', L + 'by/2.0/', C + 'Sam_Elliott_(47933132276).jpg'],
  ['James Woods', 'james-woods', ['James Woods'], 'He plays himself.', 'Toglenn', 'CC BY-SA 3.0', L + 'by-sa/3.0/', C + 'James_Woods_2015.jpg'],
  ['Phil LaMarr', 'phil-lamarr', ['Ollie Williams', 'Judge Blackman'], '', 'Kevin Paul', 'CC BY 4.0', L + 'by/4.0/', C + 'Phil_LaMarr_at_Los_Angeles_Comic_Con_2026-4.jpg'],
  ['Kevin Michael Richardson', 'kevin-michael-richardson', ['Jerome', 'Cleveland Jr.'], '', 'Gage Skidmore', 'CC BY-SA 2.0', L + 'by-sa/2.0/', C + 'Kevin_Michael_Richardson_(25875895270)_(cropped).jpg'],
  ['Wallace Shawn', 'wallace-shawn', ['Bertram'], "Stewie's half-brother.", 'Bryan Berlin', 'CC BY-SA 4.0', L + 'by-sa/4.0/', C + 'Wallace_Shawn_Jay_Kelly-37_(cropped).jpg'],
  ['Tony Sirico', 'tony-sirico', ['Vinny'], 'The dog the family adopted after Brian died.', 'Lakisha A. Croley, U.S. Air Force', 'Public domain', '', C + 'Tony_Sirico,_2010.jpg']
];
