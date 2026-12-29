//start coroutine when heal spell dropped
void Start()
{
    StartCoroutine(StartHealEffect());
}

IEnumerator StartHealEffect()
{
    //only heals at pusles, not every frame
    while(currentPulse <= numberOfPulses)
    {
        HealEffect();

        currentPulse++;
        //Debug.Log(currentPulse);
        //Debug.Log(time);

        yield return new WaitForSeconds(timeBTWPulses);
    }

    Destroy(gameObject);
}

void HealEffect()
{
    Collider[] colliders = Physics.OverlapSphere(transform.position, spellRadius);

    //List<TroopsManager> troops = new List<TroopsManager>();

    foreach(Collider insideCollider in colliders)
    {
        TroopsManager troops = insideCollider.GetComponent<TroopsManager>();

        if( troops != null)
        {
            troops.Heal(healAmount);
        }
    }
}
