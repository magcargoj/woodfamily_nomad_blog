/**
 * Wood Family Registry
 * Dynamic age calculation for the whole family.
 */

export const FAMILY_DATA = {
  jeremy: { name: 'Jeremy', birthday: '1992-08-18' },
  ashley: { name: 'Ashley', birthday: '1993-03-29' },
  brooklynne: { name: 'Brooklynne', birthday: '2014-11-25' },
  rowan: { name: 'Rowan', birthday: '2016-06-24' },
  everleigh: { name: 'Everleigh', birthday: '2020-05-20' },
  coast: { name: 'Coast', birthday: '2024-08-09' },
};

/**
 * Calculates age based on a birthdate string (YYYY-MM-DD)
 */
export const calculateAge = (birthday) => {
  const birthDate = new Date(birthday);
  const today = new Date();
  
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

/**
 * Returns the whole family with dynamic ages
 */
export const getFamilyRegistry = () => {
  return Object.entries(FAMILY_DATA).reduce((acc, [key, member]) => {
    acc[key] = {
      ...member,
      age: calculateAge(member.birthday),
    };
    return acc;
  }, {});
};
