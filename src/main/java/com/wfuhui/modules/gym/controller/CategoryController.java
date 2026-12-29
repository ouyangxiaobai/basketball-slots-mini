package com.wfuhui.modules.gym.controller;

import com.wfuhui.common.utils.Query;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.entity.CategoryEntity;
import com.wfuhui.modules.gym.service.CategoryService;
import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.AbstractController;

import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 * 分类
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
@RestController
@RequestMapping("/gym/category")
public class CategoryController{
	@Autowired
	private CategoryService categoryService;
	
	/**
	 * 列表
	 */
	@RequestMapping("/list")
	public R list(@RequestParam Map<String, Object> params){
		params.put("sidx", "sort");
    	params.put("order", "ASC");
		//查询列表数据
        Query query = new Query(params);

		List<CategoryEntity> categoryList = categoryService.queryList(query);
		int total = categoryService.queryTotal(query);
		return R.ok().put("rows", categoryList).put("total", total);
	}
	
	/**
	 * 查询全部
	 * @return
	 */
	@RequestMapping("/getAll")
	public R getAll(@RequestParam Map<String, Object> params){
		params.put("sidx", "sort");
    	params.put("order", "ASC");
		List<CategoryEntity> categoryList = categoryService.queryList(params);
		return R.ok().put("categoryList", categoryList);
	}
	
	
	/**
	 * 信息
	 */
	@RequestMapping("/info/{categoryId}")
	public R info(@PathVariable("categoryId") Integer categoryId){
		CategoryEntity category = categoryService.queryObject(categoryId);
		
		return R.ok().put("category", category);
	}
	
	/**
	 * 保存
	 */
	@RequestMapping("/save")
	public R save(@RequestBody CategoryEntity category){
		category.setCreateTime(new Date());
		categoryService.save(category);
		
		return R.ok();
	}
	
	/**
	 * 修改
	 */
	@RequestMapping("/update")
	public R update(@RequestBody CategoryEntity category){
		categoryService.update(category);
		
		return R.ok();
	}
	
	/**
	 * 删除
	 */
	@RequestMapping("/delete")
	public R delete(@RequestBody Integer[] categoryIds){
		categoryService.deleteBatch(categoryIds);
		
		return R.ok();
	}
	
}
