//start coroutine when rage spell dropped
void Start()
{
    foreach (TroopsManager t in FindObjectsOfType<TroopsManager>())
    {
        allTroops.Add(t);
    }

    StartCoroutine(StartRageEffect());
}

IEnumerator StartRageEffect()
{
    while (currentPulse <= numberOfPulses)
    {
        RageEffect();


        //foreach (TroopsManager troops in allTroops)
        //{
        //    if(troops != null && (transform.position - troops.transform.position).sqrMagnitude > spellRadius)
        //    {
        //        //Debug.Log("Dance");
        //        troops.RemoveRageEffect();
        //    }
        //
        //
        //}
            //RemoveRage();
        currentPulse++;
        //Debug.Log(currentPulse);
        //Debug.Log(time);

        yield return new WaitForSeconds(timeBTWPulses);
    }
    //Debug.Log("Rage over");
    foreach (TroopsManager troops in allTroops)
    {
        if (troops != null)
        {
            troops.RemoveRageEffect();
        }
    }

    Destroy(gameObject);
}

void RageEffect()
{
    Collider[] colliders = Physics.OverlapSphere(transform.position, spellRadius);

    //List<TroopsManager> troops = new List<TroopsManager>();

    foreach (Collider insideCollider in colliders)
    {
        TroopsManager troops = insideCollider.GetComponent<TroopsManager>();

        if (troops != null)
        {
            //ragedTroops.Add(troops);
            //troops.inSideAnotherRage = true;
            troops.Rage(damageIncrease, speedIncrease, this.gameObject);
        }

        //else if(troops != null && (transform.position - troops.transform.position).sqrMagnitude > spellRadius)
        //{
        //    Debug.Log("moved");
        //    troops.RemoveRageEffect();
        //}
    }

    //foreach(TroopsManager troops in allTroops)
    //{
    //    if (troops != null && (transform.position - troops.transform.position).sqrMagnitude > spellRadius)
    //    {
    //        //Debug.Log("moved");
    //        troops.RemoveRageEffect();
    //    }
    //}
}
