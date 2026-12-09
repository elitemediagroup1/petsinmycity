'use strict';

const { municipalities, agencies } = require('../content/geography/new-jersey-directory.json');
const { municipal, ordinanceDirectory } = require('../content/geography/new-jersey-pet-sources.json');
const reviewed = '2026-12-09';
const statePath = '/states/new-jersey/';
const health = 'https://www.nj.gov/health/lh/documents/LocalHealthDirectory.pdf';
const government = 'https://www.nj.gov/nj/gov/county/localgov.shtml';
const licensing = 'https://www.nj.gov/health/vph/dog-licensing/';
const control = 'https://www.nj.gov/health/vph/animal-control/';
const parkResources = {
  Atlantic: 'https://www.atlanticcountynj.gov/government/county-departments/department-of-public-works/division-of-parks-and-recreation/general-guidelines-prohibited-activities',
  Bergen: 'https://co.bergen.nj.us/images/Departments__Services/Parks/parks-guide-2024/parks-guide-2024---interactive.pdf',
  Burlington: 'https://www.burlingtoncountynj.gov/919/County-Parks',
  Camden: 'https://www.camdencounty.com/service/parks/',
  'Cape May': 'https://www.capemaycountynj.gov/1160/FAQs',
  Cumberland: 'https://www.cumberlandcountynj.gov/parks',
  Essex: 'https://essexcountyparks.org/parks',
  Gloucester: 'https://gloucestercountynj.gov/768/Park-Rules-PDF',
  Hudson: 'https://www.welcometohudsoncounty.com/en/resources/hudson-county-parks/',
  Hunterdon: 'https://www.co.hunterdon.nj.us/DocumentCenter/View/1235/Reservable-Facilities-Guide-PDF',
  Mercer: 'https://visit.mercercountynj.gov/outdoors-trails/',
  Middlesex: 'https://www.middlesexcountynj.gov/find-programs-and-resources/parks-and-recreation/regulations-fees',
  Monmouth: 'https://www.monmouthcountyparks.com/documents/132/regs_public_use_parks_rec_areas.pdf',
  Morris: 'https://www.morrisparks.net/parks-trails/rules-regulations/',
  Ocean: '/ocean-county/dog-parks/',
  Passaic: 'https://www.passaiccountynj.org/departments/parks-recreation/parks',
  Salem: 'https://visitsalemcountynj.com/parks-natural-wonders/',
  Somerset: 'https://visitsomersetnj.org/dog-friendly/',
  Sussex: 'https://www.sussex.nj.us/DocumentCenter/View/4002/2026-Sussex-County-Directory-PDF#page=54',
  Union: 'https://ucnj.org/parks-recreation/echo-lake-dog-park/',
  Warren: 'https://www.warrencountynj.gov/government/land-preservation-department/open-space-preservation-recreation',
};
const counties = [...new Set(municipalities.map(town => town.county))];
const primary = {
  '0714': ['Newark Animal Control Bureau', 'Use the city bureau for animal pickups or complaints involving stray, injured or unwanted animals. Ask the bureau where an impounded pet was taken.', 'https://www.newarknj.gov/212/Animal-Control-Bureau'],
  '0906': ['Jersey City Animal Care & Control', 'Use the city shelter section for adoptions and the animal-control section for help with a stray.', 'https://www.jerseycitynj.gov/cityhall/health/divisionofanimalcarecontrol'],
  '1608': ['Paterson dog licensing ordinance', 'Paterson sets out local licensing and control requirements in its city code. Confirm application instructions with the city before applying or renewing.', 'https://ecode360.com/8550119'],
  '2004': ['Elizabeth Animal Control', 'Use the city Animal Control Program contact to confirm which service handles the address where the animal was found.', 'https://elizabethnj.org/562/Animal-Control'],
  '0408': ['Camden animal control and shelter contacts', 'Camden lists its animal-control provider separately from Homeward Bound Pet Adoption Center. Contact the appropriate office for an incident or to ask about a reclaim.', 'https://www.camdennj.gov/animal-control/'],
  '1111': ['City of Trenton animal shelter', 'Trenton identifies its animal shelter as the municipal impound facility. Confirm visiting and reclaim arrangements with the city before traveling.', 'https://trentonnj.org/DocumentCenter/View/10729/BID2026-10-MANAGEMENT-AND-OPERATIONAL-SUPPORT-AND-COMPLIANCE-SERVICES-FOR-THE-TRENTON-ANIMAL-SHELTER?bidId=#page=47'],
  '1205': ['Edison Municipal Animal Shelter', 'The state facility directory lists the Edison shelter at 125 Municipal Boulevard. Call 732-248-7278 to confirm hours, service area and reclaim instructions.', 'https://www.nj.gov/health/vph/documents/shelters_and_impoundment_facilities_with_websites.pdf#page=2'],
  '1225': ['Woodbridge Animal Control Office and shelter', 'The township handles animal control and operates the animal shelter in Sewaren. Contact the division to check services and visiting arrangements.', 'https://www.twp.woodbridge.nj.us/495/Animal-Control-Office'],
  '1515': ['Lakewood animal-control ordinance', 'Lakewood publishes local licensing and animal-control provisions in Chapter 5. Confirm current application instructions with the township.', 'https://www.lakewoodnj.gov/images/db/u-1-3921-Lakewood-Animal-Control-Ordinance-Chapter-5-includes-Pet-Waste-definition.pdf'],
  '1508': ['Toms River pet licenses and adoptions', 'The township publishes its dog-license form and local licensing instructions. Start there for renewal and follow the township’s separately listed adoption resources.', 'https://www.tomsrivertownship.com/175/Pet-Licenses-Adoptions'],
  '1103': ['Hamilton Township Animal Shelter', 'Check Hamilton’s shelter page before bringing an animal in. The township publishes intake restrictions and distinguishes public drop-offs from animal-control calls.', 'https://www.hamiltontwpnj.gov/Animalshelter'],
  '0409': ['Cherry Hill Animal Control', 'The township provides animal-control contacts and links to pet licensing. Use the township office to confirm where to report an animal issue.', 'https://www.chnj.gov/372/Animal-Control'],
  '1332': ['Middletown animal control and licensing', 'Middletown’s Animal Control Clerk issues dog and cat licenses. Use the municipal page for the local application and licensing details for each species.', 'https://middletownnj.org/209/Animal-Control-Licensing'],
  '1507': ['Brick dog licensing ordinance', 'Brick’s ordinance sets out its annual dog reporting and licensing requirements. Confirm the current application and renewal procedure with the township.', 'https://ecode360.com/6896310'],
  '1215': ['Old Bridge Animal Control and Animal Shelter', 'The township lists the shelter next to the municipal complex at One Old Bridge Plaza. Check the municipal page and contact the office before visiting or bringing an animal.', 'https://www.oldbridge.com/page/animal-control'],
  '1429': ['Parsippany-Troy Hills animal control and dog licensing ordinance', 'The township’s ordinance covers local dog licensing and animal-control duties. Consult the relevant section and confirm application instructions with the municipality.', 'https://ecode360.com/5106038'],
  '1808': ['Franklin Township Animal Control and Adoption Services', 'This Franklin Township is in Somerset County. The township lists its own animal shelter and directs residents to the police department to reach the animal control officer.', 'https://www.franklintwpnj.org/departments/animal-control'],
  '1531': ['Stafford animal facility', 'The township directs owners to 360 Haywood Road in Manahawkin for pets impounded by its animal control. The township lists 609-978-0127 for reclaim arrangements.', 'https://www.staffordnj.gov/669/Manahawkin-Animal-Facility'],
  '1502': ['Barnegat Light public leash and beach rules', 'Barnegat Light has a seasonal restriction on dogs in beach and dune areas and a public-place leash rule.', 'https://ecode360.com/37577929'],
  '1504': ['Beach Haven beach restrictions', 'Check the borough code for seasonal restrictions and conditions for exercising dogs along the beachfront.', 'https://ecode360.com/8937394'],
  '1510': ['Harvey Cedars ocean beach rules', 'Check the borough animal code for the ocean-beach restriction and public-place rules before visiting.', 'https://ecode360.com/40156084'],
  '1518': ['Long Beach Township public beaches', 'The township sets seasonal public beach restrictions and a separate rule for Bayview Park.', 'https://ecode360.com/10302237'],
  '1529': ['Ship Bottom beach regulations', 'The borough publishes its off-season leash policy. Ask the borough to confirm dates before visiting near the seasonal change.', 'https://shipbottom.org/government/public-safety/police-department/beach-regulations/'],
  '1532': ['Surf City ocean beach rules', 'The borough code allows dogs on the ocean beach from October 1 through April 30. Check posted restrictions at your entrance.', 'https://ecode360.com/36053505'],
};

const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const countyPath = county => statePath + 'counties/' + slug(county) + '/';
const townPath = town => countyPath(town.county) + slug(town.name) + '/';
const legacyTown = name => municipalities.find(town => town.name === name ||
  town.name.replace(/ (?:City|Township|Borough|Town|Village)$/, '') === name);

function createNewJersey({ page, write, esc, link, cities, routeForCity }) {
  const existing = new Map(cities.map(city => [legacyTown(city.name)?.code, routeForCity(city)]));
  if (municipalities.length !== 564 || counties.length !== 21 || existing.has(undefined) ||
      new Set(municipalities.map(town => town.code)).size !== 564 ||
      new Set(municipalities.map(townPath)).size !== 564 ||
      municipalities.some(town => !/^\d{10}$/.test(agencies[town.agency]?.phone || '')) ||
      Object.keys(primary).some(code => !municipalities.some(town => town.code === code)) ||
      Object.keys(municipal).length !== 564 ||
      new Set(Object.values(municipal).map(entry => entry.at(-1))).size !== 564 ||
      municipalities.some(town => !/^https:\/\//.test(municipal[town.code]?.at(-1) || '')) ||
      counties.some(county => !parkResources[county])) {
    throw new Error('New Jersey municipal inventory or route mapping is incomplete');
  }
  const pathFor = town => existing.get(town.code) || townPath(town);
  const corrections = '<p>' + link('mailto:help@elitemediagroup.io?subject=New%20Jersey%20pet%20directory%20correction', 'Suggest a local update') + '</p>';
  const list = items => '<ul class="geo-inline-list">' + items.map(([url,label]) => '<li>' + link(url,label) + '</li>').join('') + '</ul>';
  const stateDirectory = '<section class="geo-section" id="nj-counties"><h2>Browse all 564 municipalities by county</h2>' +
    '<p>Find your town’s pet licensing or ordinance source, public-health office, and nearby pet services. Use the county to distinguish towns with the same name. Local health assignments follow the November 2026 state directory.</p>' +
    '<label for="nj-town-search">Find a New Jersey municipality</label> <input id="nj-town-search" class="geo-search" type="search" placeholder="Town or county">' +
    '<p id="nj-town-status" role="status"></p><ul id="nj-town-results" class="geo-inline-list" hidden></ul>' +
    list(counties.map(county => [countyPath(county), county + ' County'])) +
    '<p>' + link('/ocean-county/', 'Ocean County and LBI pet guide') + '</p></section><script src="/assets/new-jersey-search.js" defer></script>';

  function localRules(town) {
    const source = municipal[town.code];
    const [title, description, url] = source;
    if (source.length === 3) {
      return '<h3>' + esc(title) + '</h3><p>' + esc(description) + '</p><p>' + link(url, 'Open the municipal pet resource') + '</p>';
    }
    return '<h3>Find the local pet rules</h3><p>Open the code for ' + esc(town.name) + ' in ' + esc(town.county) +
      ' County. Search it for animal licensing, dogs at large, leashes, and animal control. The clerk can confirm recent changes and point you to the current license application.</p><p>' +
      link(title, 'Open ' + town.name + ' municipal ordinances') + ' · ' + link(ordinanceDirectory, 'NJ Department of Community Affairs code directory (Excel)') + '</p>';
  }

  function parks(county) {
    return '<section class="geo-section"><h2>Parks and pet access in ' + esc(county) + ' County</h2>' +
      '<p>Check the park operator for pet access, leash rules and seasonal closures before going. Different properties can have different rules.</p><p>' +
      link(parkResources[county], 'Explore ' + county + ' County park resources') + '</p></section>';
  }

  function contacts(town) {
    const agency = agencies[town.agency];
    const local = primary[town.code];
    const phone = agency.phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return '<section class="geo-section" id="nj-pet-contacts"><h2>Pet licensing and animal control in ' + esc(town.name) + '</h2>' +
      (local ? '<h3>' + esc(local[0]) + '</h3><p>' + esc(local[1]) + '</p><p>' + link(local[2], 'Official local source') + '</p>' : '') +
      localRules(town) +
      '<h3>Local public-health contact</h3><p>The state lists ' + esc(agency.name) + ' as serving ' + esc(town.name) +
      '. For a stray or lost pet, ask the municipal police non-emergency desk or local health department which officer and licensed facility cover the address.</p><p>' +
      link('tel:+1' + agency.phone, 'Call the listed health office at ' + phone) + ' · ' +
      link(health + '#page=' + (agency.page + 1), 'NJ health directory entry') +
      '</p><h3>Where do I get a dog license?</h3><p>Start with the municipality where your dog lives. Check its current application, rabies records, renewal dates and fees.</p><p>' +
      link(town.municipalSite || government, town.municipalSite ? 'Municipal website listed by NJ.gov' : 'NJ municipal website directory') + ' · ' + link(licensing, 'State dog licensing guidance') + ' · ' +
      link(control, 'State animal control guidance') + '</p><p>' +
      link(countyPath(town.county), town.county + ' County parks and pet resources') + '</p>' + corrections + '</section>';
  }

  function build() {
    const paths = [];
    const stateCrumbs = [['Home', '/'], ['New Jersey', statePath]];
    for (const county of counties) {
      const towns = municipalities.filter(town => town.county === county);
      const route = countyPath(county);
      const desc = 'Find pet licensing, local health contacts and nearby pet services for all ' + towns.length + ' municipalities in ' + county + ' County, New Jersey.';
      const body = '<section class="geo-hero"><div class="container"><h1>' + esc(county) + ' County pet resources</h1><p class="geo-lede">' + esc(desc) + '</p></div></section>' +
        '<div class="container"><section class="geo-section"><h2>Find your municipality</h2>' + list(towns.map(town => [pathFor(town), town.name])) +
        (county === 'Ocean' ? '<p>' + link('/ocean-county/', 'Ocean County and LBI beaches, parks and shelters') + '</p>' : '') + '</section>' + parks(county) + '</div>';
      write(route, page(route, county + ' County Pet Resources | Municipality Directory', desc, body, [...stateCrumbs, [county + ' County', route]]));
      paths.push(route);
    }
    for (const town of municipalities) {
      if (existing.has(town.code)) continue;
      const route = townPath(town);
      const where = town.name + ', ' + town.county + ' County';
      const desc = 'Find pet licensing, animal control and veterinary search options in ' + where + ', New Jersey. Includes the local public-health contact.';
      const queries = [['Veterinarians', 'veterinarians'], ['Grooming', 'pet groomers'], ['Boarding', 'pet boarding'], ['Dog training', 'dog trainers'], ['Dog parks', 'dog parks']];
      const searches = list(queries.map(([label, term]) => ['https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(term + ' in ' + where + ', NJ'), label]));
      const body = '<section class="geo-hero"><div class="container"><h1>Pet resources in ' + esc(town.name) + '</h1><p class="geo-lede">' + esc(desc) + '</p></div></section>' +
        '<div class="container">' + contacts(town) + '<section class="geo-section"><h2>Search nearby pet services</h2><p>Results can include nearby towns. Confirm service area and availability directly.</p>' + searches +
        (town.county === 'Ocean' ? '<p>' + link('/ocean-county/', 'Ocean County and LBI beaches, parks and shelters') + '</p>' : '') + '</section></div>';
      write(route, page(route, where + ' Pet Resources | PetsInMyCity', desc, body, [...stateCrumbs, [town.county + ' County', countyPath(town.county)], [town.name, route]]));
      paths.push(route);
    }
    return paths;
  }
  return {
    build, stateDirectory, reviewed,
    searchIndex: municipalities.map(town => {
      const alias = town.code === '1531' ? 'Manahawkin' : ['1502','1504','1510','1518','1529','1532'].includes(town.code) ? 'Long Beach Island LBI' : '';
      return [town.name, town.county, pathFor(town), alias];
    }),
    cityContacts: name => contacts(legacyTown(name)),
  };
}
module.exports = { createNewJersey };
