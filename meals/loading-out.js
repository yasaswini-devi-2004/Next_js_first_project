import classes from "./loading.module.css";

export default function MealsLoadingpage(){
    return(
        <p className={classes.loading}>Fetching Meals...</p>
    );
}