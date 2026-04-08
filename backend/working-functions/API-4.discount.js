const GENERIC_ERROR= 'there is an error';


function isFiniteNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
}

export function calculateDiscountRate(age, drivingExperienceYears){
    const ageIsValid = isFiniteNumber(age) && Number.isInteger(age) && age >=0;
    const experienceIsValid = isFiniteNumber(drivingExperienceYears) 
                    && Number.isInteger(drivingExperienceYears)
                    && drivingExperienceYears >=0;

    if(!ageIsValid || !experienceIsValid){
        return { ok: false, error: GENERIC_ERROR };
    }

    let discountRate = 0;

    if (age >= 25) discountRate += 5;
    if (drivingExperienceYears >=5 ) discountRate +=5;
    if (age >= 40) discountRate +=5;
    if (drivingExperienceYears >=10 ) discountRate +=5;
    
    if (discountRate >20) discountRate=20;
    return {ok: true, discountRate}

}
