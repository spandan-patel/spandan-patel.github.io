//ohter code as any troops, just below method is overridden
public override void TakeDamage(float damage)
{
    base.TakeDamage(damage);
    //Debug.Log(damage);

    if(damage >= health && !alreadySpawned)
    {
        alreadySpawned = true;

        GameObject golemite1 = Instantiate(golemite, golemiteSpawnPoint[0].position, Quaternion.identity) as GameObject;
        GameObject golemite2 = Instantiate(golemite, golemiteSpawnPoint[1].position, Quaternion.identity) as GameObject;

        foreach (BuildingsManager bm in FindObjectsOfType<BuildingsManager>())
        {
            Renderer renderer = bm.transform.GetChild(0).GetComponent<Renderer>();
            float centerToEdgeDistance = renderer.bounds.size.x;

            if ((bm.transform.position - transform.position).sqrMagnitude - centerToEdgeDistance <= 1.5f)
            {
                bm.TakeDamage(deathDamage);
                //Debug.Log(deathDamage);
            }
        }
    }
}
