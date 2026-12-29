package com.wfuhui.modules.gym.controller;

import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.apache.commons.lang3.StringUtils;
import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.wfuhui.common.exception.RException;
import com.wfuhui.common.utils.Query;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.entity.GymEntity;
import com.wfuhui.modules.gym.service.GymService;

/**
 * 体育馆
 *
 * @author lzl
 * @email 2803180149@qq.com
 */
@RestController
@RequestMapping("/gym")
public class GymController {
    @Autowired
    private GymService gymService;
    
    
    @RequestMapping("/listAll")
    public R listAll(@RequestParam Map<String, Object> params) {
        //查询列表数据
    	params.put("sidx", "sort");
    	params.put("order", "ASC");
        Query query = new Query(params);
        List<GymEntity> gymList = gymService.queryList(query);

        return R.ok().put("gymList", gymList);
    }

    /**
     * 列表
     */
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params) {
    	params.put("sidx", "sort");
    	params.put("order", "ASC");
        //查询列表数据
        Query query = new Query(params);
        List<GymEntity> gymList = gymService.queryList(query);
        int total = gymService.queryTotal(query);

        return R.ok().put("rows", gymList).put("total", total);
    }


    /**
     * 信息
     */
    @RequestMapping("/info/{gymId}")
    public R info(@PathVariable("gymId") Integer gymId) {
        GymEntity gym = gymService.queryObject(gymId);

        return R.ok().put("gym", gym);
    }

    /**
     * 保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody GymEntity gym) {
        gym.setCreateTime(new Date());
        gymService.save(gym);

        return R.ok();
    }

    /**
     * 修改
     */
    @RequestMapping("/update")
    public R update(@RequestBody GymEntity gym) {
        gymService.update(gym);

        return R.ok();
    }

    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Integer[] gymIds) {
        gymService.deleteBatch(gymIds);

        return R.ok();
    }

    @RequestMapping("/getAll")
    public R getAll() {
        Map<String, Object> query = new HashMap<>();
        List<GymEntity> gymList = gymService.queryList(query);
        return R.ok().put("gymList", gymList);
    }

}
