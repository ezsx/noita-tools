// data/scripts/biomes/scale.lua
import Base from "../Base";
class Scale extends Base {
  chestLevel = 3;

  spawn_small_enemies(x: number, y: number) {}
  spawn_big_enemies(x: number, y: number) {}
  spawn_items(x: number, y: number) {}
  spawn_props(x: number, y: number) {}
  spawn_props2(x: number, y: number) {}
  spawn_props3(x: number, y: number) {}
  spawn_lamp(x: number, y: number) {}
  load_pixel_scene(x: number, y: number) {}
  load_pixel_scene2(x: number, y: number) {}
  spawn_unique_enemy(x: number, y: number) {}
  spawn_unique_enemy2(x: number, y: number) {}
  spawn_unique_enemy3(x: number, y: number) {}
  spawn_ghostlamp(x: number, y: number) {}
  spawn_candles(x: number, y: number) {}
  spawn_potions(x: number, y: number) {}
  spawn_wands(x: number, y: number) {}
  spawn_end_portal(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_orb(x: number, y: number) {}
  spawn_perk(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_all_perks(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  init(x: number, y: number) {
    // check_parallel_pos()/persistent sun flags are unavailable in the map provider context; the default game state uses the old scale.
    this.LoadPixelScene("data/biome_impl/overworld/scale_old.png", "", x + 100, y + 382, "", true);
  
  }
  spawn_rock1(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_rock2(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_prize(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
}
export default Scale;
